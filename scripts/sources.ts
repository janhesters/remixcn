// Assembles the complete SOURCES.md: the tracked file's shared credits, with
// each catalog entry's rows from sources/entries/<entry>.md, where it has one,
// in the table between its entry-sources markers, and each block's row from
// sources/blocks/<block>.md in the table between its block-sources markers,
// both in the catalog's order. A migration or block PR then changes only its
// own file. The conformance matrix and the workspace tests read the same
// assembled text, and `bun run build:sources` writes it to dist/sources/,
// with its relative links pointing back at the workspace's files.
// Usage: node scripts/sources.ts [--out directory]
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import type { Catalog } from './contracts.ts'

const workspaceRoot = fileURLToPath(new URL('..', import.meta.url))

export const fragmentsDirectory = 'sources/blocks'
export const begin = '<!-- block-sources:begin -->'
export const end = '<!-- block-sources:end -->'
export const entryFragmentsDirectory = 'sources/entries'
export const entryBegin = '<!-- entry-sources:begin -->'
export const entryEnd = '<!-- entry-sources:end -->'
export const tableHeader = ['| RemixCN file | Upstream | What changed |', '| --- | --- | --- |']

/** A catalog entry, with the files that are its own. */
export interface SourceEntry {
  name: string
  title: string
  target: string
  exampleTarget?: string
}

export interface SourcesInput {
  /** The tracked SOURCES.md. */
  root: string
  /** The catalog's block names, in its order. */
  blocks: string[]
  /** Each file of sources/blocks/ by its name, such as sidebar-07.md, with its text. */
  fragments: Record<string, string>
  /** The catalog's entries, helpers and patterns, in its order. */
  entries?: SourceEntry[]
  /** Each file of sources/entries/ by its name, such as alert.md, with its text. */
  entryFragments?: Record<string, string>
}

/** The trimmed cells of a Markdown table row, split at each pipe that no backslash escapes. */
export function rowCells(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim())
}

/** Whether a line is a table row, as GitHub reads one: it starts with a pipe, and its closing pipe is optional. */
const isTableRow = (line: string) => line.trim().startsWith('|')

/** Whether a first cell starts with a whole path in backticks, such as `registry/ui/alert.tsx`. */
const startsWithPath = (cell: string) => /^`[^`\s]+`/.test(cell)

/**
 * The trimmed first cell of each table row of a text that starts with a path
 * in backticks: the files the row credits, however the row pads its cells and
 * whether or not it closes with a pipe.
 */
export function sourceRows(text: string): string[] {
  return text
    .split('\n')
    .filter(isTableRow)
    .map((line) => rowCells(line.trim())[0]!)
    .filter(startsWithPath)
}

/**
 * Whether a row's first cell credits `file`: by its path, by its file name
 * after a first path in the same directory, or as `<name>-example.tsx for` a
 * list of titles that holds the entry's.
 */
export function rowCovers(row: string, file: string, title: string): boolean {
  if (row.includes(`\`${file}\``)) return true
  let directory = file.slice(0, file.lastIndexOf('/') + 1)
  let name = file.slice(directory.length)
  if (row.startsWith(`\`${directory}`) && row.includes(`\`${name}\``)) return true
  let titles = /^`registry\/examples\/<name>-example\.tsx` for (.+)$/.exec(row)?.[1]
  return name.endsWith('-example.tsx') && titles !== undefined && titles.split(/, | and /).includes(title)
}

/** The columns of the Adapted files table: the RemixCN file, its upstream and what changed. */
const columns = rowCells(tableHeader[0]!).length

/** The rows of one credit file, or the problems that keep it from crediting `first` in its first row. */
function fragmentRows(file: string, first: string, text: string): { rows: string[]; problems: string[] } {
  let lines = text.split('\n')
  if (text.includes('\r') || lines.pop() !== '')
    return { rows: [], problems: [`${file} must use LF line ends and end with one`] }
  let rows = lines.slice(tableHeader.length)
  if (
    lines[0] !== tableHeader[0] ||
    lines[1] !== tableHeader[1] ||
    rows.length === 0 ||
    rows.some((row) => !isTableRow(row))
  ) {
    return {
      rows: [],
      problems: [`${file} must hold the Adapted files table header and then one row per credited path, nothing else`],
    }
  }
  let malformed = rows.flatMap((row, index) => {
    let cells = rowCells(row)
    if (cells.length !== columns || cells.some((cell) => cell === '')) {
      return [`${file} row ${index + 1} must fill its three cells: the RemixCN file, its upstream and what changed`]
    }
    if (!startsWithPath(cells[0]!)) {
      return [`${file} row ${index + 1} must start its first cell with a path in backticks, such as \`${first}\``]
    }
    return []
  })
  if (malformed.length > 0) return { rows: [], problems: malformed }
  if (rowCells(rows[0]!)[0] !== `\`${first}\``) {
    return { rows: [], problems: [`${file} must credit \`${first}\` in its first row`] }
  }
  return { rows, problems: [] }
}

/** The names in `fragments` that aren't `<name>.md` of a known name. */
function strayFragments(fragments: Record<string, string>, names: string[]): string[] {
  let known = new Set(names)
  return Object.keys(fragments)
    .sort()
    .filter((name) => !name.endsWith('.md') || !known.has(name.replace(/\.md$/, '')))
}

/**
 * Each problem of an entry's file that credits one of the catalog's entry
 * paths, a target or an example, that another place credits too: SOURCES.md
 * itself, another entry's file or a block's.
 */
function duplicateCredits(places: Array<{ file: string; rows: string[] }>, entries: SourceEntry[]): string[] {
  let problems: string[] = []
  for (let entry of entries) {
    for (let path of [entry.target, entry.exampleTarget ?? []].flat()) {
      let crediting = places.filter((place) => place.rows.some((row) => rowCovers(row, path, entry.title)))
      for (let place of crediting) {
        if (!place.file.startsWith(`${entryFragmentsDirectory}/`)) continue
        let others = crediting.filter((other) => other !== place).map((other) => other.file)
        if (others.length > 0) {
          problems.push(
            `${place.file} credits \`${path}\`, which ${others.join(' and ')} ${others.length === 1 ? 'credits' : 'credit'} too: keep one credit for it`,
          )
        }
      }
    }
  }
  return problems.sort((a, b) => a.localeCompare(b, 'en'))
}

/** The root with `rows` as one table between `from` and `to`, or undefined without one pair of them. */
function fillMarkers(root: string, from: string, to: string, rows: string[]): string | undefined {
  let start = root.indexOf(from)
  let stop = root.indexOf(to)
  if (start === -1 || stop < start || root.indexOf(from, start + 1) !== -1 || root.indexOf(to, stop + 1) !== -1) {
    return undefined
  }
  let table = ['', '', ...tableHeader, ...rows, '', ''].join('\n')
  return root.slice(0, start + from.length) + table + root.slice(stop)
}

/**
 * The complete SOURCES.md and every problem with its parts: a block without
 * its file, a file without its block or entry, a file that isn't one block's
 * or entry's rows, an entry's file that credits a target or example another
 * place credits too, and missing or repeated markers. The text is the same
 * bytes for the same input, whatever the order of its files.
 */
export function assembleSources({ root, blocks, fragments, entries = [], entryFragments = {} }: SourcesInput): {
  text: string
  problems: string[]
} {
  let problems: string[] = []
  for (let name of strayFragments(fragments, blocks)) {
    problems.push(`${fragmentsDirectory}/${name} credits no block of registry/catalog.json`)
  }

  let blockRows: string[] = []
  let places: Array<{ file: string; rows: string[] }> = [{ file: 'SOURCES.md', rows: sourceRows(root) }]
  for (let block of blocks) {
    let file = `${fragmentsDirectory}/${block}.md`
    let text = fragments[`${block}.md`]
    if (text === undefined) {
      problems.push(`${file} is missing: every block needs its credit row there`)
      continue
    }
    let fragment = fragmentRows(file, `registry/blocks/${block}/`, text)
    problems.push(...fragment.problems)
    blockRows.push(...fragment.rows)
    places.push({ file, rows: sourceRows(fragment.rows.join('\n')) })
  }

  for (let name of strayFragments(
    entryFragments,
    entries.map((entry) => entry.name),
  )) {
    problems.push(`${entryFragmentsDirectory}/${name} credits no entry of registry/catalog.json`)
  }
  let entryRows: string[] = []
  for (let entry of entries) {
    let text = entryFragments[`${entry.name}.md`]
    if (text === undefined) continue
    let file = `${entryFragmentsDirectory}/${entry.name}.md`
    let fragment = fragmentRows(file, entry.target, text)
    problems.push(...fragment.problems)
    entryRows.push(...fragment.rows)
    places.push({ file, rows: sourceRows(fragment.rows.join('\n')) })
  }
  problems.push(...duplicateCredits(places, entries))

  let text = root
  for (let [from, to, rows] of [
    [entryBegin, entryEnd, entryRows],
    [begin, end, blockRows],
  ] as const) {
    let filled = fillMarkers(text, from, to, rows)
    if (filled === undefined) {
      problems.push(`SOURCES.md needs one ${from} and one ${to} after it`)
      return { text: root, problems }
    }
    text = filled
  }
  return { text, problems }
}

/**
 * The text with each relative link target, such as `sources/blocks/`, read
 * from `base`, the path from the folder the text is written to back to the
 * workspace, such as `../..` for dist/sources/. URLs, fragments and absolute
 * paths stay as they are.
 */
export function rebaseLinks(text: string, base: string): string {
  if (base === '' || base === '.') return text
  return text.replace(/\]\(([^()\s]+)\)/g, (link, target: string) =>
    /^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(target) ? link : `](${base}/${target})`,
  )
}

/** Reads the tracked SOURCES.md, the catalog's entries and blocks, and their files from a workspace. */
export function readSourcesInput(directory = workspaceRoot): SourcesInput {
  let read = (file: string) => readFileSync(join(directory, file), 'utf8')
  let readFolder = (folder: string) => {
    let path = join(directory, folder)
    let names = existsSync(path) ? readdirSync(path).sort() : []
    return Object.fromEntries(names.map((name) => [name, read(`${folder}/${name}`)]))
  }
  let catalog = JSON.parse(read('registry/catalog.json')) as Catalog
  return {
    root: read('SOURCES.md'),
    blocks: (catalog.blocks?.items ?? []).map((block) => block.name),
    fragments: readFolder(fragmentsDirectory),
    entries: [...catalog.entries, ...catalog.helpers, ...(catalog.patterns ?? [])].map(
      ({ name, title, target, exampleTarget }) => ({ name, title, target, exampleTarget }),
    ),
    entryFragments: readFolder(entryFragmentsDirectory),
  }
}

/** The complete SOURCES.md of a workspace, with its problems. */
export function readSources(directory = workspaceRoot) {
  return assembleSources(readSourcesInput(directory))
}

if (import.meta.main) {
  let { values } = parseArgs({ options: { out: { type: 'string' } } })
  let out = resolve(values.out ?? join(workspaceRoot, 'dist/sources'))
  let { text, problems } = readSources()
  for (let problem of problems) console.error(`✗ ${problem}`)
  if (problems.length > 0) {
    console.error('Wrote nothing.')
    process.exitCode = 1
  } else {
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'SOURCES.md'), rebaseLinks(text, relative(out, workspaceRoot).split(sep).join('/')))
    console.log(`✓ Wrote ${relative(process.cwd(), join(out, 'SOURCES.md')) || 'SOURCES.md'}`)
  }
}
