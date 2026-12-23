// Settles each measured docs-page row of #1518: its value on shadcn's site, in
// the build before #1518 and in the one after it, from the values
// `styles.ts --out` wrote for each build. A row counts as fixed only when
// every part it names now measures shadcn's value. Any other needs a reason
// in `kept` below, or the script fails. No check lane runs it.
//
// Usage: node docs/component-parity/batches/1518/dispositions.ts --before <dir> --after <dir> --out <dir>
// It writes dispositions.md and dispositions.json into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { kept } from './kept.ts'

const { values } = parseArgs({
  options: { before: { type: 'string' }, after: { type: 'string' }, out: { type: 'string' } },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')

type Parts = Record<string, Record<string, string>>
type Page = Record<string, Record<string, Parts>>
/** The page Dialog's measurement took: every shared part is on it. */
const component = 'dialog'
const read = (folder: string, side: string) =>
  (JSON.parse(readFileSync(join(folder, `${component}.${side}.json`), 'utf8')) as { page: Page }).page
const sides = {
  shadcn: read(values.after, 'shadcn'),
  before: read(values.before, 'remixcn'),
  after: read(values.after, 'remixcn'),
}

const table = readFileSync(new URL('../../style-differences.md', import.meta.url), 'utf8')
const rows = table
  .split('\n')
  .filter((line) => /^\| docs-pages-\w+ \|/.test(line) && line.includes('[#1518]'))
  .map((line) => {
    let cells = line.split(/(?<!\\)\|/).map((cell) => cell.trim().replaceAll('\\|', '|'))
    let [, id, where, width, mode, property] = cells
    let named = where!.split('<br>').find((group) => group.startsWith('every page')) ?? where!.split('<br>')[0]!
    let parts = named
      .slice(named.indexOf(' · ') + 3)
      .split(', ')
      .map((part) => part.trim())
    return { id: id!, parts, width: width!, mode: mode!, property: property!, recorded: cells[6]!, was: cells[7]! }
  })

const list = (choice: string, all: string[]) => (choice === 'both' ? all : [choice])
/** Reads a row's value on one side, for each part, window and theme it names, and joins the ones that differ. */
function value(side: keyof typeof sides, { parts, width, mode, property }: (typeof rows)[number]) {
  let found = parts.flatMap((part) =>
    list(width, ['desktop', 'mobile']).flatMap((window) =>
      list(mode, ['light', 'dark']).map(
        (theme) => sides[side][`${window}-${theme}`]?.[component]?.[part]?.[property] ?? 'not measured',
      ),
    ),
  )
  return found
}
const shown = (found: string[]) => [...new Set(found)].join(' / ')

const settled = rows.map((row) => {
  let [shadcn, before, after] = [value('shadcn', row), value('before', row), value('after', row)]
  let same = after.every((item, index) => item === shadcn[index] && item !== 'not measured')
  let reason = kept.find(({ ids }) => ids.includes(row.id))?.reason
  return {
    id: row.id,
    parts: row.parts,
    width: row.width,
    mode: row.mode,
    property: row.property,
    recorded: row.recorded,
    shadcn: shown(shadcn),
    before: shown(before),
    after: shown(after),
    outcome: same ? 'fixed' : reason ? 'kept' : 'open',
    reason: same ? '' : (reason ?? ''),
  }
})

const open = settled.filter(({ outcome }) => outcome === 'open')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })
writeFileSync(join(out, 'dispositions.json'), `${JSON.stringify(settled, null, 2)}\n`)
const cell = (text: string) => text.replaceAll('|', '\\|')
const count = (outcome: string) => settled.filter((row) => row.outcome === outcome).length
writeFileSync(
  join(out, 'dispositions.md'),
  `# The docs page's rows of #1518, settled

${rows.length} rows, measured on Dialog's page: ${count('fixed')} fixed, ${count('kept')} kept, ${count('open')} open. A kept row names its reason below.

| Row | Part | Width | Mode | Property | shadcn | Before | After | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${settled
  .map(
    (row) =>
      `| ${[row.id, row.parts.join(', '), row.width, row.mode, row.property, row.shadcn, row.before, row.after].map(cell).join(' | ')} | ${row.outcome === 'kept' ? `kept: ${cell(row.reason)}` : row.outcome} |`,
  )
  .join('\n')}
`,
)
console.log(`${count('fixed')} fixed, ${count('kept')} kept, ${open.length} open of ${rows.length}`)
for (let row of open) {
  console.log(
    `${row.id} ${row.parts.join(', ')} ${row.width} ${row.mode} ${row.property}: shadcn ${row.shadcn}, after ${row.after}`,
  )
}
process.exitCode = open.length ? 1 : 0
