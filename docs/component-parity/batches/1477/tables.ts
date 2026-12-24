// Writes the readable tables of what settings.ts and decisions.ts measured
// (#1477), and one settings.json. A difference that the default look has too,
// as `parity:styles --out` measured it, isn't listed again. It opens no page.
//
// Usage: node docs/component-parity/batches/1477/tables.ts --measured <dir> --settings <dir> --decisions <dir> --ref <commit> --out <dir>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { combos } from '../../style-records.ts'
import { pairs } from './pairs.ts'
import type { Pair } from './pairs.ts'
import { family, settingReasonOf } from './reasons.ts'

const { values } = parseArgs({
  options: {
    measured: { type: 'string' },
    settings: { type: 'string' },
    decisions: { type: 'string' },
    ref: { type: 'string' },
    out: { type: 'string' },
  },
})
if (!values.measured || !values.settings || !values.decisions || !values.ref || !values.out)
  throw new Error('Name --measured, --settings, --decisions, --ref and --out')
const { ref } = values
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const cell = (text: string) => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
const row = (cells: string[]) => `| ${cells.map(cell).join(' | ')} |`
const table = (head: string[], rows: string[][]) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n')
const read = (folder: string, file: string) => JSON.parse(readFileSync(join(resolve(folder), file), 'utf8'))
const write = (file: string, parts: string[]) => writeFileSync(join(out, file), `${parts.join('\n\n')}\n`)

interface Setting {
  compared: number
  same: number
  differs: { where: string[]; when: string[]; property: string; shadcn: string; remixcn: string }[]
}

const keyOf = ({ combo, place, property, shadcn, remixcn }: Omit<Pair, 'same'>) =>
  [combo, place, property, shadcn, remixcn].join('|')

/** What differs in one setting only, one line per pair of values. */
function group(name: string): Record<string, Setting> {
  let usual = (side: string) => read(values.measured!, `${name}.${side}.json`).styles
  let known = new Set(
    pairs(usual('shadcn'), usual('remixcn'))
      .filter(({ same }) => !same)
      .map(keyOf),
  )
  let measured = read(values.settings!, `${name}.json`) as Record<
    string,
    { compared: number; differs: Omit<Pair, 'same'>[] }
  >
  return Object.fromEntries(
    Object.entries(measured).map(([setting, { compared, differs }]) => {
      let rows = Map.groupBy(
        differs.filter((pair) => !known.has(keyOf(pair))),
        ({ property, shadcn, remixcn }) => [property, shadcn, remixcn].join('|'),
      )
      return [
        setting,
        {
          compared,
          same: compared - differs.length,
          differs: [...rows.values()].map((all) => ({
            where: [...new Set(all.map(({ place }) => place))],
            when: combos.filter((combo) => all.some((pair) => pair.combo === combo)),
            property: all[0].property,
            shadcn: all[0].shadcn,
            remixcn: all[0].remixcn,
          })),
        },
      ]
    }),
  )
}

const settings = Object.fromEntries(family.map((name) => [name, group(name)]))
writeFileSync(join(out, 'settings.json'), `${JSON.stringify({ remixcn: ref, components: settings })}\n`)

const unexplained: string[] = []
const names = ['more contrast', 'forced colors']
write('settings.md', [
  '# The main demos with more contrast and in forced colors',
  `[\`settings.ts\`](../../../batches/1477/settings.ts) read each main demo at rest, focused and open, on shadcn's live page and on a build of \`${ref}\`, in the four windows and themes. The tables list only what differs in the setting and doesn't in the default look. Every value is in [settings.json](settings.json).`,
  ...names.flatMap((setting) => {
    let reasons = new Map<string, { on: Set<string>; count: number; example: string }>()
    for (let name of family)
      for (let one of settings[name][setting].differs) {
        let reason = settingReasonOf(setting, one)
        if (!reason) unexplained.push(`${name} · ${setting} · ${JSON.stringify(one)}`)
        let known = reasons.get(reason ?? 'No reason yet') ?? { on: new Set(), count: 0, example: '' }
        known.on.add(name)
        known.count += 1
        known.example ||= `${name}, ${one.where[0]}, ${one.property}: ${one.shadcn} → ${one.remixcn}`
        reasons.set(reason ?? 'No reason yet', known)
      }
    return [
      `## ${setting[0].toUpperCase()}${setting.slice(1)}`,
      table(
        ['Why', 'Differences', 'Components', 'For example, shadcn → RemixCN'],
        [...reasons].map(([reason, { on, count, example }]) => [reason, `${count}`, [...on].join(', '), example]),
      ),
      table(
        ['Component', 'Compared values', 'Equal', 'Differ only here'],
        family.map((name) => {
          let { compared, same, differs } = settings[name][setting]
          return [name, `${compared}`, `${same}`, `${differs.length}`]
        }),
      ),
    ]
  }),
])

type Readings = Record<string, Record<string, { shadcn?: string; remixcn?: string }>>
const { reference, components } = read(values.decisions, 'decisions.json') as {
  reference: string[]
  components: Record<string, Readings>
}
writeFileSync(join(out, 'decisions.json'), `${JSON.stringify({ reference, remixcn: ref, components }, null, 1)}\n`)

/** One line per outcome, with the windows and themes that gave it. */
function outcomes(places: Readings[string]) {
  let seen = new Map<string, string[]>()
  for (let [place, { shadcn = 'no such example', remixcn = 'no such example' }] of Object.entries(places)) {
    let key = JSON.stringify([shadcn, remixcn])
    seen.set(key, [...(seen.get(key) ?? []), place])
  }
  return [...seen].map(([key, where]) => {
    let [shadcn, remixcn] = JSON.parse(key) as [string, string]
    let when = where.length === Object.keys(places).length ? 'All four' : where.join(', ')
    return [when, shadcn, remixcn, shadcn === remixcn ? 'Same' : 'Differs']
  })
}
write('decisions.md', [
  '# Kept behavior, tried again on both sites',
  `[\`decisions.ts\`](../../../batches/1477/decisions.ts) tried each step on shadcn's live page, deployment \`${reference.join(', ')}\`, and on a build of \`${ref}\`, with a mouse at 1280×800 and touch at 390×844, in light and dark. A number names its [earlier decision](../../../prior-decisions.md#decisions).`,
  ...family.flatMap((name) => [
    `## ${name}`,
    table(
      ['Step', 'Window and theme', 'shadcn', 'RemixCN', 'Result'],
      Object.entries(components[name] ?? {}).flatMap(([title, places]) =>
        outcomes(places).map((cells) => [title, ...cells]),
      ),
    ),
  ]),
])

console.log(`Without a reason: ${unexplained.length}`)
for (let one of unexplained) console.log(one)
process.exitCode = unexplained.length ? 1 : 0
