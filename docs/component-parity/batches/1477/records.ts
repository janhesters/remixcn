// Settles the family's recorded differences (#1477) on one build of combined
// main, from the folder `parity:styles --out` leaves: every row the comparison
// said to fix, and everything that still differs, each with its reason.
//
// Usage: node docs/component-parity/batches/1477/records.ts [<component> …] --measured <dir> --ref <commit> --out <dir>
//        node docs/component-parity/batches/1477/records.ts --from <records.json> --out <dir>
// The second form writes the report again from results it saved, without the measurements.
// It writes records.json and records.md, prints what has no reason yet, and
// exits with 1 then. It opens no page.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import {
  absent,
  alignSides,
  docsPages,
  flatten,
  presence,
  readRecord,
  reasonOf,
  refreshRecord,
  sameValue,
  unreviewed,
} from '../../style-records.ts'
import type { Combo, Difference, SideStyles, StyleRecord } from '../../style-records.ts'
import { recommendationOf, rowId, ticketOf } from '../../style-table.ts'
import { dispositions, docsReasonOf, family as all, reasonFor, repairs, revised } from './reasons.ts'
import type { Disposition } from './reasons.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    measured: { type: 'string' },
    ref: { type: 'string' },
    from: { type: 'string' },
    out: { type: 'string' },
  },
})
if (!values.out || (!values.from && !(values.measured && values.ref)))
  throw new Error('Name --out, and --from or both --measured and --ref')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

interface Capture {
  styles: SideStyles
  page: SideStyles
  identity?: { build?: string }
  failures: string[]
}

type Cells = ReturnType<typeof flatten>
type Cell = Cells extends Map<string, infer One> ? One : never
const combosOf = ({ viewports, themes }: Difference) =>
  viewports.flatMap((viewport) => themes.map((theme): Combo => `${viewport}-${theme}`))
const placesOf = ({ at }: Difference) => at.join('; ').replaceAll('* · ', 'every example · ')
const whenOf = ({ viewports, themes }: Difference) => `${viewports.join(' and ')}, ${themes.join(' and ')}`

/** Whether a difference's places hold a part, whose name may end in its label. */
function covers(difference: Difference, state: string, part: string) {
  return difference.at.some((place) => {
    let split = place.lastIndexOf(' · ')
    let [wanted, wantedPart] = [place.slice(0, split), place.slice(split + 3)]
    let except = wanted.startsWith('* except ') ? wanted.slice(9).split(', ') : []
    let inState = wanted.startsWith('*') ? !except.includes(state) : wanted === state
    return inState && (wantedPart === part || wantedPart === part.split(': ')[0])
  })
}

/**
 * What both sites measure now at the places of a recorded row. `why` names the
 * reasons of the cells that still differ.
 */
function settle(
  component: string,
  record: StyleRecord,
  difference: Difference,
  [shadcn, remixcn]: [Cells, Cells],
  why: (open: Cell[]) => string[],
) {
  let { property } = difference
  let combos = combosOf(difference)
  let cellsOf = (cells: Cells) =>
    new Map(
      [...cells].filter(
        ([, cell]) =>
          cell.property === property && combos.includes(cell.combo) && covers(difference, cell.state, cell.part),
      ),
    )
  let [left, right] = [cellsOf(shadcn), cellsOf(remixcn)]
  let names = [...new Set([...left.keys(), ...right.keys()])]
  // A row of the docs pages covers every page, and shadcn's Date Picker page has no installation tabs to compare.
  if (component === docsPages && property !== presence && names.some((name) => left.has(name)))
    names = names.filter((name) => left.has(name))
  let valueOf = (cells: Cells, name: string) => cells.get(name)?.value ?? absent
  let open = names.filter((name) => !sameValue(property, valueOf(left, name), valueOf(right, name)))
  let show = (cells: Cells, chosen: string[]) =>
    [...new Set(chosen.map((name) => valueOf(cells, name)))].join(', ') || absent
  let reason = reasonOf(record, difference.reason)!
  let result = !names.length ? 'not measured' : open.length ? 'differs' : 'matches'
  return {
    id: rowId(component, difference),
    owner: ticketOf(component, reason),
    where: placesOf(difference),
    when: whenOf(difference),
    property,
    recorded: { shadcn: difference.shadcn, remixcn: difference.remixcn },
    now: open.length
      ? { shadcn: show(left, open), remixcn: show(right, open) }
      : { shadcn: show(left, names), remixcn: show(right, names) },
    places: names.length,
    open: open.length,
    result,
    reasons: open.length ? why(open.map((name) => (left.get(name) ?? right.get(name))!)) : [],
  }
}

const recommends = (record: StyleRecord, { reason }: Difference) => {
  let known = reasonOf(record, reason)
  return known && recommendationOf(known)
}

/** Settles every row from the captures `parity:styles --out` left in a folder. */
function measure(folder: string, remixcn: string) {
  let family = all.filter((name) => !positionals.length || positionals.includes(name))
  let captures = new Map<string, Record<'shadcn' | 'remixcn', Capture>>()
  for (let name of family) {
    let read = (side: string) => JSON.parse(readFileSync(join(folder, `${name}.${side}.json`), 'utf8')) as Capture
    let sides = { shadcn: read('shadcn'), remixcn: read('remixcn') }
    let failures = [...sides.shadcn.failures, ...sides.remixcn.failures]
    if (failures.length) throw new Error(`${name} wasn't measured whole: ${failures.join('; ')}`)
    captures.set(name, sides)
  }

  let components = family.map((component) => {
    let record = readRecord(component)
    let { shadcn, remixcn } = captures.get(component)!
    let aligned = alignSides(shadcn.styles, remixcn.styles)
    let cells = aligned.map(flatten) as [Cells, Cells]
    let next = refreshRecord(record, record, shadcn.styles, remixcn.styles)
    let remaining = next.differences.map((difference) => {
      let one = {
        id: rowId(component, difference),
        where: placesOf(difference),
        when: whenOf(difference),
        property: difference.property,
        shadcn: difference.shadcn,
        remixcn: difference.remixcn,
      }
      let found = reasonFor(component, one)
      let known =
        difference.reason !== unreviewed && recommends(record, difference) === 'keep' && !revised.includes(found)
      return { one, known, reason: known ? difference.reason : found, difference }
    })
    // A recorded row that still differs takes the reasons of the places it holds now.
    let why = (open: Cell[]) => [
      ...new Set(
        open.map(
          ({ combo, state, part, property }) =>
            remaining.find(
              ({ difference }) =>
                difference.property === property &&
                combosOf(difference).includes(combo) &&
                covers(difference, state, part),
            )?.reason ?? unreviewed,
        ),
      ),
    ]
    let fixes = record.differences
      .filter((difference) => recommends(record, difference) === 'fix')
      .map((difference) => settle(component, record, difference, cells, why))
    let compared = [...cells[0]].filter(([name, { property }]) => cells[1].has(name) && property !== presence)
    let same = compared.filter(([name, { property, value }]) => sameValue(property, value, cells[1].get(name)!.value))
    return {
      component,
      compared: compared.length,
      same: same.length,
      fixes,
      remaining: remaining.map(({ one, known, reason }) => ({ ...one, known, reason })),
    }
  })

  /** The docs pages' rows, measured on each of the family's pages. */
  let docs = (() => {
    let record = readRecord(docsPages)
    let merge = (side: 'shadcn' | 'remixcn') => {
      let merged: SideStyles = {}
      for (let combo of ['desktop-light', 'desktop-dark', 'mobile-light', 'mobile-dark'] as const)
        merged[combo] = Object.assign({}, ...family.map((name) => captures.get(name)![side].page[combo]))
      return merged
    }
    let cells = alignSides(merge('shadcn'), merge('remixcn')).map(flatten) as [Cells, Cells]
    return record.differences
      .filter((difference) => recommends(record, difference) === 'fix')
      .map((difference) =>
        settle(docsPages, record, difference, cells, () => [docsReasonOf(rowId(docsPages, difference))]),
      )
      .filter(({ places }) => places > 0)
  })()

  let reference = [...new Set([...captures.values()].map(({ shadcn }) => shadcn.identity?.build ?? 'unknown'))]
  return { reference, remixcn, components, docs }
}

const results: ReturnType<typeof measure> = values.from
  ? JSON.parse(readFileSync(resolve(values.from), 'utf8'))
  : measure(resolve(values.measured!), values.ref!)
const { reference, remixcn, components, docs } = results
writeFileSync(join(out, 'records.json'), `${JSON.stringify(results, null, 1)}\n`)

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
const row = (cells: string[]) => `| ${cells.map(cell).join(' | ')} |`
const table = (head: string[], rows: string[][]) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n')
const repo = 'https://github.com/janhesters/remixcn'
const repairOf = (component: string, owner: number | undefined) => {
  let issue = component === 'command' && owner === 1477 ? 1533 : owner!
  return `[#${issue}](${repo}/issues/${issue}), [PR #${repairs[issue]}](${repo}/pull/${repairs[issue]})`
}
/** What a reason decides: this batch's own disposition, or else the shared record's decision to keep it. */
const decisionOf = (component: string, name: string): Disposition | undefined => {
  if (dispositions[name]) return dispositions[name]
  let known = reasonOf(readRecord(component), name)
  if (!known || recommendationOf(known) !== 'keep') return undefined
  return {
    result: 'Keep',
    text: known.text,
    evidence: '[The recorded comparison](../../../style-differences-keep.md#reasons-to-keep)',
  }
}
const verdict = (component: string, { result, reasons }: (typeof docs)[number]) => {
  if (result === 'matches') return 'Fixed'
  let kinds = [...new Set(reasons.map((reason) => decisionOf(component, reason)?.result ?? unreviewed))]
  return `${kinds.join(' and ')}: ${reasons.map((reason) => `\`${reason}\``).join(', ')}`
}
const fixTable = (component: string, rows: typeof docs) =>
  table(
    ['ID', 'Where', 'Window and theme', 'Property', 'shadcn', 'Recorded', 'Now', 'Result', 'Repair'],
    rows.map((one) => [
      one.id,
      one.where,
      one.when,
      one.property,
      one.now.shadcn,
      one.recorded.remixcn,
      one.now.remixcn,
      verdict(component, one),
      repairOf(component, one.owner),
    ]),
  )
const named = [
  ...components.map(({ component, fixes, remaining }) => ({
    component,
    reasons: [...fixes.flatMap(({ reasons }) => reasons), ...remaining.map(({ reason }) => reason)],
  })),
  { component: docsPages, reasons: docs.flatMap(({ reasons }) => reasons) },
]
const used = new Map<string, Set<string>>()
for (let { component, reasons } of named)
  for (let reason of reasons) used.set(reason, (used.get(reason) ?? new Set()).add(component))
writeFileSync(
  join(out, 'records.md'),
  `${[
    "# The family's recorded differences on combined main",
    `Measured by \`bun run parity:styles\` at 1280×800 with a mouse and 390×844 with touch, in light and dark. Reference: shadcn's live pages, deployment \`${reference.join(', ')}\`. RemixCN: a build of \`${remixcn}\`. Generated by [\`records.ts\`](../../../batches/1477/records.ts).`,
    'A **Fixed** row reads the same on both sites now. Any other names why it still differs, and [the reasons](#reasons) say what each name means.',
    '## Reasons',
    table(
      ['Name', 'Result', 'Why', 'Evidence', 'Components'],
      [...used].sort().map(([name, on]) => {
        let decision = decisionOf([...on][0], name)
        return [
          `\`${name}\``,
          decision?.result ?? unreviewed,
          decision?.text ?? '',
          decision?.evidence ?? '',
          [...on].join(', '),
        ]
      }),
    ),
    ...components.flatMap(({ component, compared, same, fixes, remaining }) => [
      `## ${component}`,
      `${same} of ${compared} compared values are equal.`,
      ...(fixes.length ? ['### Recorded as Fix', fixTable(component, fixes)] : []),
      '### What still differs',
      table(
        ['Where', 'Window and theme', 'Property', 'shadcn', 'RemixCN', 'Reason'],
        remaining.map((one) => [one.where, one.when, one.property, one.shadcn, one.remixcn, `\`${one.reason}\``]),
      ),
    ]),
    '## The docs pages around them',
    fixTable(docsPages, docs),
  ].join('\n\n')}\n`,
)
const undecided = (component: string, reasons: string[]) => reasons.some((reason) => !decisionOf(component, reason))
const unexplained = [
  ...components.flatMap(({ component, fixes, remaining }) => [
    ...fixes.filter(({ result, reasons }) => result === 'not measured' || undecided(component, reasons)),
    ...remaining.filter(({ reason }) => undecided(component, [reason])).map((row) => ({ component, ...row })),
  ]),
  ...docs.filter(({ reasons }) => undecided(docsPages, reasons)),
]
for (let { component, compared, same, fixes, remaining } of components) {
  let count = (result: string) => fixes.filter((row) => row.result === result).length
  console.log(
    `${component}: ${same}/${compared} equal; fixes ${count('matches')} match, ${count('differs')} differ, ${count('not measured')} not measured; ${remaining.length} remain`,
  )
}
console.log(`docs pages: ${docs.filter(({ result }) => result === 'matches').length} of ${docs.length} fix rows match`)
console.log(`Without a reason: ${unexplained.length}`)
for (let row of unexplained) console.log(JSON.stringify(row))
process.exitCode = unexplained.length ? 1 : 0
