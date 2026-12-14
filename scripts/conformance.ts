// The catalog conformance matrix (#38): each base entry, recipe and AI Elements
// pattern with its registry payload, the module it installs and its exports,
// its examples, its site page and notes, its source notices and the ticket
// that owns it, and each block's source notice. It lists every gap as a problem.
// `--write` generates the complete report, docs/conformance.md's narrative with
// the matrix between its markers, into dist/conformance/conformance.md, and
// writes nothing on a gap. The matrix itself is never tracked, so a migration
// changes only its own entry's files and the report follows them.
// Usage: node --import remix/node-tsx scripts/conformance.ts [--write] [--out directory]
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { exportedNames, readModuleApi } from '../apps/docs/app/api.ts'
import { pages } from '../apps/docs/app/pages.ts'
import { aliasImports, componentReference, entryOfImport } from '../apps/docs/app/reference.ts'
import { catalogItems, checkSourceHeader } from './contracts.ts'
import type { Catalog, CatalogItem } from './contracts.ts'
import { readRegistryItems } from './registry-manifest.ts'
import { readSources, rebaseLinks, rowCells, rowCovers, sourceRows } from './sources.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (file: string) => readFileSync(new URL(file, `file://${root}`), 'utf8')

/**
 * The port ticket that owns each base entry and recipe: its "Assigned catalog
 * entries". AI Elements patterns take their batch's ticket from the catalog.
 */
export const owners: Record<string, string[]> = {
  '#6': ['button', 'button-group'],
  '#7': [
    'alert',
    'aspect-ratio',
    'avatar',
    'badge',
    'breadcrumb',
    'card',
    'direction',
    'empty',
    'item',
    'kbd',
    'progress',
    'separator',
    'skeleton',
    'spinner',
    'typography',
  ],
  '#8': ['field', 'input', 'label', 'native-select', 'textarea'],
  '#9': ['checkbox', 'radio-group', 'switch', 'toggle', 'toggle-group'],
  '#10': ['slider'],
  '#11': ['input-group', 'input-otp'],
  '#12': ['accordion', 'collapsible', 'tabs', 'pagination'],
  '#13': ['dialog', 'alert-dialog', 'sheet'],
  '#14': ['drawer'],
  '#15': ['popover', 'hover-card', 'tooltip'],
  '#16': ['context-menu', 'menubar', 'navigation-menu'],
  '#17': ['select'],
  '#18': ['combobox'],
  '#19': ['command'],
  '#20': ['calendar', 'date-picker'],
  '#21': ['table', 'data-table'],
  '#22': ['chart'],
  '#23': ['carousel'],
  '#24': ['resizable', 'scroll-area'],
  '#25': ['toast', 'sonner'],
  '#26': ['sidebar'],
  '#27': ['attachment', 'bubble', 'marker', 'message'],
  '#28': ['code-block'],
  '#29': ['trace'],
  '#30': ['message-scroller'],
  '#31': ['questionnaire'],
  '#83': ['dropdown-menu'],
  '#134': ['form'],
}

interface RegistryItem {
  name: string
  type: string
  registryDependencies?: string[]
  files: Array<{ path: string; type: string; target: string }>
}

export interface MatrixRow {
  name: string
  title: string
  kind: 'component' | 'recipe' | 'pattern'
  owner: string
  /** The payload `remixcn add` and shadcn's tools fetch, under the site's `r/`. */
  payload: string
  /** Every file `remixcn add <name>` installs, its dependencies' too. */
  installs: number
  /** What the installed module exports: its parts, events, functions, values, mixins, namespaces and re-exports. */
  exports: string[]
  /** The examples its page shows, exports of its example file. */
  examples: string[]
  page: string
  notes: string
}

/** The inputs `buildMatrix()` reads from the workspace, unless a caller passes its own. */
export interface MatrixInput {
  catalog?: Catalog
  /** The registry's items, as registry/items/ holds them. */
  items?: Array<{ name: string }>
}

const expectedType = { component: 'registry:ui', recipe: 'registry:component', pattern: 'registry:component' }

function exportNames(file: string): string[] {
  return exportedNames(readModuleApi(file))
}

/** The ticket that owns `item`, or the problems that keep it from having exactly one. */
function ownerOf(item: CatalogItem, catalog: Catalog): string | string[] {
  if (item.kind === 'pattern') {
    let ticket = catalog.batches.find((batch) => batch.id === item.batch)?.ticket
    return ticket ?? [`${item.name}: its batch ${item.batch} names no ticket`]
  }
  let tickets = Object.entries(owners)
    .filter(([, names]) => names.includes(item.name))
    .map(([ticket]) => ticket)
  if (tickets.length === 1) return tickets[0]!
  return [`${item.name}: ${tickets.length === 0 ? 'no ticket owns it' : `owned by ${tickets.join(' and ')}`}`]
}

/**
 * Whether a family's notes name `file`: its path, or its file name, as a
 * shared page such as controls.md does, or for an example file the
 * `<name>-example.tsx` form such a page uses for each of its entries.
 */
function namesFile(text: string, file: string): boolean {
  let name = file.slice(file.lastIndexOf('/') + 1)
  return (
    text.includes(file) ||
    text.includes(`/${name}`) ||
    text.includes(`\`${name}\``) ||
    (name.endsWith('-example.tsx') && text.includes('`registry/examples/<name>-example.tsx`'))
  )
}

/**
 * Builds the matrix from the workspace and lists each gap: an entry without an
 * owner, payload, export, example, site page, notes or notices, a payload that
 * installs another file or misses an import's item, notes that no longer name
 * the entry's files, and a helper the registry leaves out without saying why.
 */
export function buildMatrix(input: MatrixInput = {}): { rows: MatrixRow[]; problems: string[] } {
  let catalog = input.catalog ?? (JSON.parse(read('registry/catalog.json')) as Catalog)
  let items = new Map((input.items ?? readRegistryItems(root)).map((item) => [item.name, item as RegistryItem]))
  let assembled = readSources()
  let credits = sourceRows(assembled.text)
  let pagesByName = new Map(pages.flatMap((page) => (page.reference ? [[page.reference.name, page] as const] : [])))
  let entries = catalogItems(catalog).filter((item) => item.kind !== 'helper')
  let known = new Set(entries.map((item) => item.name))
  let problems: string[] = [...assembled.problems]
  let rows: MatrixRow[] = []

  for (let [ticket, names] of Object.entries(owners)) {
    for (let name of names)
      if (!known.has(name)) problems.push(`${ticket} owns ${name}, which the catalog doesn't list`)
  }

  for (let entry of entries) {
    let kind = entry.kind as MatrixRow['kind']
    let issues: string[] = []
    let owner = ownerOf(entry, catalog)
    if (Array.isArray(owner)) issues.push(...owner)

    let item = items.get(entry.name)
    let page = pagesByName.get(entry.name)
    if (!item) {
      problems.push(`${entry.name}: the registry ships no payload for it`)
      continue
    }
    if (item.type !== expectedType[kind]) issues.push(`its payload is ${item.type}, not ${expectedType[kind]}`)
    if (item.files.length !== 1 || item.files[0]!.path !== entry.target) {
      issues.push(`its payload installs ${item.files.map((file) => file.path).join(', ')}, not ${entry.target}`)
    }

    let source = read(entry.target)
    let dependencies = new Set((item.registryDependencies ?? []).map((name) => name.replace(/^@remixcn\//, '')))
    for (let specifier of aliasImports(source)) {
      let imported = entryOfImport(specifier)
      if (imported !== entry.name && !dependencies.has(imported)) {
        issues.push(`it imports ${specifier}, but its payload doesn't list @remixcn/${imported}`)
      }
    }
    issues.push(...checkSourceHeader(source, entry.title))

    let exports = exportNames(entry.target)
    if (exports.length === 0) issues.push(`${entry.target} exports nothing`)

    let exampleFile = entry.exampleTarget ?? entry.target
    if (!page?.reference) {
      issues.push('the site has no page for it')
    } else {
      if (page.reference.examples.length === 0) issues.push(`its page shows no example from ${exampleFile}`)
      if (page.reference.exampleFile !== exampleFile) {
        issues.push(`its page shows examples from ${page.reference.exampleFile}, not ${exampleFile}`)
      }
    }

    let notes = componentReference(entry.name).notes
    if (!existsSync(new URL(notes, `file://${root}`))) {
      issues.push(`${notes} is missing`)
    } else {
      let text = read(notes)
      for (let file of new Set([entry.target, exampleFile])) {
        if (!namesFile(text, file)) issues.push(`${notes} doesn't name ${file}`)
      }
    }
    for (let file of new Set([entry.target, exampleFile])) {
      if (!credits.some((row) => rowCovers(row, file, entry.title))) issues.push(`SOURCES.md has no row for ${file}`)
    }

    problems.push(...issues.map((issue) => (issue.startsWith(`${entry.name}:`) ? issue : `${entry.name}: ${issue}`)))
    rows.push({
      name: entry.name,
      title: entry.title,
      kind,
      owner: Array.isArray(owner) ? '' : owner,
      payload: `r/${entry.name}.json`,
      installs: componentReference(entry.name).files.length,
      exports,
      examples: page?.reference?.examples ?? [],
      page: page?.path ?? '',
      notes,
    })
  }

  let tableRows = [...assembled.text.matchAll(/^\| `.*\|$/gm)].map((match) => rowCells(match[0]))
  for (let block of catalog.blocks?.items ?? []) {
    let folder = `registry/blocks/${block.name}/`
    let row = tableRows.find(([file]) => file === `\`${folder}\``)
    if (!row) problems.push(`${block.name}: SOURCES.md has no row for ${folder}`)
    else if (!row[1] || !row[2])
      problems.push(`${block.name}: SOURCES.md's row for ${folder} names no upstream or no change`)
  }

  for (let helper of catalog.helpers) {
    if (!items.has(helper.name) && !(helper.note ?? '').startsWith('Not shipped: ')) {
      problems.push(`${helper.name}: the registry leaves the helper out, and its note doesn't say why`)
    }
  }

  return { rows, problems }
}

const begin = '<!-- conformance-matrix:begin -->'
const end = '<!-- conformance-matrix:end -->'
/** The tracked narrative: how to reproduce the report, its evidence and limitations, with markers where the matrix goes. */
export const narrativePath = 'docs/conformance.md'
/** The generated report's file name, in dist/conformance/ and in the release folder. */
export const reportFile = 'conformance.md'
const defaultOut = 'dist/conformance'

/** The matrix as the Markdown table the report shows between the narrative's markers. */
export function renderMatrix(rows: MatrixRow[]): string {
  let link = (ticket: string) => `[${ticket}](https://github.com/janhesters/remixcn/issues/${ticket.slice(1)})`
  let list = (names: string[]) => names.map((name) => `\`${name}\``).join(', ')
  return [
    begin,
    '',
    '| Entry | Kind | Owner | Payload | Installs | Exports | Examples | Page | Notes |',
    '| --- | --- | --- | --- | --: | --- | --- | --- | --- |',
    ...rows.map((row) =>
      [
        '',
        `${row.title} (\`${row.name}\`)`,
        row.kind,
        link(row.owner),
        `\`${row.payload}\``,
        row.installs,
        list(row.exports),
        list(row.examples),
        `\`${row.page}\``,
        `[${row.notes.replace(/^docs\/components\//, '')}](${row.notes.replace(/^docs\//, '')})`,
        '',
      ]
        .join(' | ')
        .trim(),
    ),
    '',
    end,
  ].join('\n')
}

/** Replaces the markers of `report`, and what they hold, with `matrix`. */
export function withMatrix(report: string, matrix: string): string {
  let from = report.indexOf(begin)
  let to = report.indexOf(end)
  if (from === -1 || to < from || report.indexOf(begin, from + 1) !== -1 || report.indexOf(end, to + 1) !== -1) {
    throw new Error(`${narrativePath} needs one ${begin} and one ${end} after it`)
  }
  return report.slice(0, from) + matrix + report.slice(to + end.length)
}

/**
 * The complete report: the narrative with the matrix of `rows` between its
 * markers, and each relative link, which the narrative reads from docs/, read
 * from `base` instead, such as `../../docs` for dist/conformance/ or the
 * repository's docs/ at a commit.
 */
export function renderReport(narrative: string, rows: MatrixRow[], base: string): string {
  return rebaseLinks(withMatrix(narrative, renderMatrix(rows)), base)
}

/** The narrative as the workspace tracks it. */
export function readNarrative(): string {
  return read(narrativePath)
}

/**
 * Generates the report of the workspace, or of `input`, with its links read
 * from `base`: its text, rows and problems. With any problem it has no text,
 * so nothing writes a report that hides a gap.
 */
export function generateReport(
  base: string,
  input: MatrixInput = {},
): { text?: string; rows: MatrixRow[]; problems: string[] } {
  let { rows, problems } = buildMatrix(input)
  if (problems.length > 0) return { rows, problems }
  return { text: renderReport(readNarrative(), rows, base), rows, problems }
}

/** `file` with every link it passes through resolved, also where the file or its folders don't exist yet. */
function realTarget(file: string): string {
  let rest: string[] = []
  let path = resolve(file)
  while (!existsSync(path)) {
    rest.unshift(basename(path))
    path = dirname(path)
  }
  return join(realpathSync(path), ...rest)
}

/**
 * Why the report mustn't be written to `file`, or nothing. Inside the
 * workspace it goes only where git ignores it, such as dist/, also through a
 * link, so it never replaces the narrative or another tracked file and
 * generating it leaves the checkout as it was.
 */
export function reportTargetProblem(file: string): string | undefined {
  let workspace = realpathSync(root)
  let target = realTarget(file)
  let inWorkspace = relative(workspace, target)
  if (inWorkspace.startsWith('..') || isAbsolute(inWorkspace)) return undefined
  let shown = inWorkspace.split(sep).join('/')
  let advice = `write it to a folder git ignores, such as ${defaultOut}, or outside the workspace`
  if (target === realpathSync(join(root, narrativePath))) {
    return `${narrativePath} is the tracked narrative, so the report never replaces it: ${advice}`
  }
  let ignored = spawnSync('git', ['check-ignore', '--quiet', '--', inWorkspace], { cwd: workspace })
  if (ignored.status !== 0) return `git doesn't ignore ${shown}, so the report would change the checkout: ${advice}`
  return undefined
}

if (import.meta.main) {
  let { values } = parseArgs({ options: { write: { type: 'boolean' }, out: { type: 'string' } } })
  if (values.write) {
    let out = resolve(values.out ?? join(root, defaultOut))
    let base = relative(out, join(root, 'docs')).split(sep).join('/')
    let targetProblem = reportTargetProblem(join(out, reportFile))
    let { text, rows, problems } = targetProblem
      ? { text: undefined, rows: [], problems: [targetProblem] }
      : generateReport(base)
    for (let problem of problems) console.error(`✗ ${problem}`)
    if (text === undefined) {
      console.error('Wrote nothing.')
      process.exitCode = 1
    } else {
      mkdirSync(out, { recursive: true })
      writeFileSync(join(out, reportFile), text)
      console.log(`✓ Wrote the report of ${rows.length} entries to ${relative(process.cwd(), join(out, reportFile))}`)
    }
  } else {
    let { rows, problems } = buildMatrix()
    for (let problem of problems) console.error(`✗ ${problem}`)
    console.log(renderMatrix(rows))
    process.exitCode = problems.length > 0 ? 1 : 0
  }
}
