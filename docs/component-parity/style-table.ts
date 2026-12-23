// The table of every recorded difference (#1476) as one Markdown page: what
// both sites have, whether to fix or keep it, which ticket has the fix, and
// why. `parity:styles --table` prints it.
import { createHash } from 'node:crypto'

import { docsPages, reasonOf, statuses } from './style-records.ts'
import type { Difference, Reason, StyleRecord } from './style-records.ts'

/** The ticket that repairs each component, when its difference is one to fix and its reason names no other. */
const owners: [ticket: number, components: string][] = [
  [1477, 'command'],
  [1478, 'alert-dialog breadcrumb dialog drawer pagination scroll-area toast'],
  [
    1479,
    'alert aspect-ratio attachment avatar badge card code-block direction empty message message-scroller progress separator skeleton',
  ],
  [1482, docsPages],
  [1488, 'accordion context-menu dropdown-menu menubar tabs'],
  [1489, 'hover-card popover tooltip'],
  [1490, 'button button-group'],
  [1491, 'input'],
  [1492, 'input-group'],
  [1493, 'textarea'],
  [1494, 'select'],
  [1495, 'native-select'],
  [1496, 'combobox'],
  [1497, 'input-otp'],
  [1498, 'toggle toggle-group'],
  [1499, 'field label'],
  [1500, 'checkbox radio-group switch'],
  [1501, 'slider'],
  [1502, 'spinner'],
  [1503, 'calendar'],
  [1504, 'date-picker'],
  [1505, 'navigation-menu'],
  [1506, 'sheet'],
  [1507, 'sidebar'],
  [1508, 'collapsible'],
  [1509, 'item'],
  [1510, 'kbd typography'],
  [1511, 'bubble'],
  [1512, 'carousel'],
  [1513, 'resizable'],
  [1514, 'data-table table'],
  [1515, 'marker trace'],
  [1516, 'chart questionnaire'],
]

export function recommendationOf(reason: Reason) {
  return reason.recommendation ?? statuses[reason.status].recommendation
}

export function ticketOf(component: string, reason: Reason) {
  return reason.ticket ?? owners.find(([, components]) => components.split(' ').includes(component))?.[0]
}

/** A row's name, which stays while its place does, whatever its values become. A repair names the rows it settles. */
export function rowId(component: string, { property, at, viewports, themes }: Difference) {
  let place = JSON.stringify([property, at, viewports, themes])
  return `${component}-${createHash('sha256').update(place).digest('hex').slice(0, 5)}`
}

const issues = 'https://github.com/janhesters/remixcn/issues'

function cell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}

const mainDemo: Record<string, string> = { rest: 'main demo', focus: 'main demo, focused' }

/** Where a difference is, in the table's words, with the parts of one state together. */
function whereOf(difference: Difference, component: string, demoStates: Set<string>) {
  let every = component === docsPages ? 'every page' : 'every example'
  let places = new Map<string, string[]>()
  for (let place of difference.at) {
    let split = place.lastIndexOf(' · ')
    let [state, part] = [place.slice(0, split), place.slice(split + 3)]
    if (state.startsWith('*')) {
      // The main demo has rows of its own, so it's no exception among the examples.
      let except = state.slice('* except '.length).split(', ')
      let named = except.filter((name) => name && (component === docsPages || !demoStates.has(name)))
      state = named.length ? `${every} except ${named.join(', ')}` : every
    } else if (component !== docsPages && demoStates.has(state)) state = mainDemo[state] ?? `main demo, ${state}`
    places.set(state, [...(places.get(state) ?? []), part])
  }
  return [...places].map(([state, parts]) => `${state} · ${parts.join(', ')}`).join('<br>')
}

const both = { viewports: 'both', themes: 'both' }

export interface Table {
  markdown: string
  rows: number
  /** How many rows to fix and to keep, by status. */
  counts: Record<string, { fix: number; keep: number }>
}

/** Every recorded difference as one Markdown table, or only the ones to fix or to keep, with the reasons it names below. */
export function renderTable(
  records: StyleRecord[],
  demoStatesOf: (component: string) => string[] = () => [],
  only?: 'fix' | 'keep',
): Table {
  let reasons = new Map<string, { reason: Reason; components: Set<string> }>()
  let counts: Table['counts'] = {}
  let tickets = new Set<number>()
  let rows: string[] = []
  for (let record of records) {
    let demoStates = new Set(['rest', 'focus', ...demoStatesOf(record.component)])
    for (let difference of record.differences) {
      let reason = reasonOf(record, difference.reason)
      if (only && reason && recommendationOf(reason) !== only) continue
      let key = JSON.stringify(reason ?? null)
      let advice = 'Unreviewed'
      if (reason) {
        let entry = reasons.get(key) ?? { reason, components: new Set() }
        entry.components.add(record.component)
        reasons.set(key, entry)
        let recommendation = recommendationOf(reason)
        let count = (counts[reason.status] ??= { fix: 0, keep: 0 })
        count[recommendation]++
        let ticket = ticketOf(record.component, reason)
        advice = recommendation === 'keep' ? 'Keep' : `**Fix**${ticket ? ` [#${ticket}]` : ''}`
        if (recommendation === 'fix' && ticket) tickets.add(ticket)
      }
      let number = [...reasons.keys()].indexOf(key) + 1
      let { viewports, themes, property, shadcn, remixcn } = difference
      rows.push(
        `| ${[
          rowId(record.component, difference),
          whereOf(difference, record.component, demoStates),
          viewports.length === 2 ? both.viewports : viewports[0],
          themes.length === 2 ? both.themes : themes[0],
          property,
          shadcn,
          remixcn,
        ]
          .map(cell)
          .join(' | ')} | ${advice} | ${reason ? `[${number}](#reason-${number})` : '-'} |`,
      )
    }
  }
  let link = (target: string) => `[${target.replace(/^https:\/\/(github\.com\/)?/, '').slice(0, 60)}](${target})`
  return {
    counts,
    rows: rows.length,
    markdown: [
      '| Row | Example or state · part | Width | Mode | Property | shadcn | RemixCN | Recommendation | Reason |',
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- |',
      ...rows,
      '',
      '## Reasons',
      '',
      ...[...reasons.values()].flatMap(({ reason, components }, index) => {
        let approval = reason.approval
          ? ` Approval: ${reason.approval}${reason.decisions ? ` ([earlier decision](prior-decisions.md#decisions) ${reason.decisions.join(', ')})` : ''}.`
          : ''
        return [
          `<a id="reason-${index + 1}"></a>**${index + 1}. ${statuses[reason.status].title}, ${recommendationOf(reason)}.** ${reason.text}${approval} Evidence: ${reason.evidence.map(link).join(', ')}. In: ${[...components].join(', ')}.`,
          '',
        ]
      }),
      ...[...tickets].sort((left, right) => left - right).map((ticket) => `[#${ticket}]: ${issues}/${ticket}`),
    ].join('\n'),
  }
}
