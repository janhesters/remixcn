// Assembles the complete SOURCES.md: the tracked file's shared credits, with
// each block's row from sources/blocks/<block>.md in the table between its
// block-sources markers, in the catalog's order. A block PR then changes only
// its own file. The conformance matrix and the workspace tests read the same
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
export const tableHeader = ['| RemixCN file | Upstream | What changed |', '| --- | --- | --- |']

export interface SourcesInput {
  /** The tracked SOURCES.md. */
  root: string
  /** The catalog's block names, in its order. */
  blocks: string[]
  /** Each file of sources/blocks/ by its name, such as sidebar-07.md, with its text. */
  fragments: Record<string, string>
}

/** The trimmed cells of a Markdown table row, split at each pipe that no backslash escapes. */
export function rowCells(row: string): string[] {
  return row
    .replace(/^\|/, '')
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim())
}

/** The columns of the Adapted files table: the RemixCN file, its upstream and what changed. */
const columns = rowCells(tableHeader[0]!).length

/** The rows of one block's file, or the problems that keep it from crediting `block`. */
function fragmentRows(block: string, text: string): { rows: string[]; problems: string[] } {
  let file = `${fragmentsDirectory}/${block}.md`
  let lines = text.split('\n')
  if (text.includes('\r') || lines.pop() !== '')
    return { rows: [], problems: [`${file} must use LF line ends and end with one`] }
  let rows = lines.slice(tableHeader.length)
  if (
    lines[0] !== tableHeader[0] ||
    lines[1] !== tableHeader[1] ||
    rows.length === 0 ||
    rows.some((row) => !/^\| `.+ \|$/.test(row))
  ) {
    return {
      rows: [],
      problems: [`${file} must hold the Adapted files table header and then one row per credited path, nothing else`],
    }
  }
  if (rowCells(rows[0]!)[0] !== `\`registry/blocks/${block}/\``) {
    return { rows: [], problems: [`${file} must credit \`registry/blocks/${block}/\` in its first row`] }
  }
  let incomplete = rows.flatMap((row, index) => {
    let cells = rowCells(row)
    return cells.length === columns && cells.every((cell) => cell !== '') ? [] : [index + 1]
  })
  if (incomplete.length > 0) {
    return {
      rows: [],
      problems: incomplete.map(
        (row) => `${file} row ${row} must fill its three cells: the RemixCN file, its upstream and what changed`,
      ),
    }
  }
  return { rows, problems: [] }
}

/**
 * The complete SOURCES.md and every problem with its parts: a block without
 * its file, a file without its block, a file that isn't one block's rows, and
 * missing or repeated markers. The text is the same bytes for the same input.
 */
export function assembleSources({ root, blocks, fragments }: SourcesInput): { text: string; problems: string[] } {
  let problems: string[] = []
  let known = new Set(blocks)
  for (let name of Object.keys(fragments).sort()) {
    let block = name.replace(/\.md$/, '')
    if (!name.endsWith('.md') || !known.has(block)) {
      problems.push(`${fragmentsDirectory}/${name} credits no block of registry/catalog.json`)
    }
  }

  let rows: string[] = []
  for (let block of blocks) {
    let text = fragments[`${block}.md`]
    if (text === undefined) {
      problems.push(`${fragmentsDirectory}/${block}.md is missing: every block needs its credit row there`)
      continue
    }
    let fragment = fragmentRows(block, text)
    problems.push(...fragment.problems)
    rows.push(...fragment.rows)
  }

  let from = root.indexOf(begin)
  let to = root.indexOf(end)
  if (from === -1 || to < from || root.indexOf(begin, from + 1) !== -1 || root.indexOf(end, to + 1) !== -1) {
    problems.push(`SOURCES.md needs one ${begin} and one ${end} after it`)
    return { text: root, problems }
  }
  let table = ['', '', ...tableHeader, ...rows, '', ''].join('\n')
  return { text: root.slice(0, from + begin.length) + table + root.slice(to), problems }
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

/** Reads the tracked SOURCES.md, the catalog's blocks and their files from a workspace. */
export function readSourcesInput(directory = workspaceRoot): SourcesInput {
  let read = (file: string) => readFileSync(join(directory, file), 'utf8')
  let catalog = JSON.parse(read('registry/catalog.json')) as Catalog
  let folder = join(directory, fragmentsDirectory)
  let names = existsSync(folder) ? readdirSync(folder).sort() : []
  return {
    root: read('SOURCES.md'),
    blocks: (catalog.blocks?.items ?? []).map((block) => block.name),
    fragments: Object.fromEntries(names.map((name) => [name, read(`${fragmentsDirectory}/${name}`)])),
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
