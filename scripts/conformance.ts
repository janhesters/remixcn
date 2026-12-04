// The catalog conformance matrix (#38): each base entry, recipe and AI Elements
// pattern with its registry payload, the module it installs and its exports,
// its examples, its site page and notes, its source notices and the ticket
// that owns it, and each block's source notice. It lists every gap as a problem, and writes the matrix into
// docs/conformance.md.
// Usage: node --import remix/node-tsx scripts/conformance.ts [--write]
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { readModuleApi } from '../apps/docs/app/api.ts'
import { pages } from '../apps/docs/app/pages.ts'
import { aliasImports, componentReference, entryOfImport } from '../apps/docs/app/reference.ts'
import { catalogItems, checkSourceHeader } from './contracts.ts'
import type { Catalog, CatalogItem } from './contracts.ts'
import { readSources, rowCells } from './sources.ts'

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
  /** What the installed module exports: its parts, events, functions, values and re-exports. */
  exports: string[]
  /** The examples its page shows, exports of its example file. */
  examples: string[]
  page: string
  notes: string
}

const expectedType = { component: 'registry:ui', recipe: 'registry:component', pattern: 'registry:component' }

function exportNames(file: string): string[] {
  let api = readModuleApi(file)
  return [...api.parts, ...api.events, ...api.functions, ...api.values, ...api.reexports].map((entry) => entry.name)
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

/** The first cell of each row of SOURCES.md's tables: the files the row credits. */
function sourceRows(sources: string): string[] {
  return [...sources.matchAll(/^\| (`[^|]*) \|/gm)].map((match) => match[1]!)
}

/**
 * Whether a SOURCES.md row credits `file`: by its path, by its file name after
 * a first path in the same directory, or as `<name>-example.tsx for` a list of
 * titles that holds the entry's.
 */
function rowCovers(row: string, file: string, title: string): boolean {
  if (row.includes(`\`${file}\``)) return true
  let directory = file.slice(0, file.lastIndexOf('/') + 1)
  let name = file.slice(directory.length)
  if (row.startsWith(`\`${directory}`) && row.includes(`\`${name}\``)) return true
  let titles = /^`registry\/examples\/<name>-example\.tsx` for (.+)$/.exec(row)?.[1]
  return name.endsWith('-example.tsx') && titles !== undefined && titles.split(/, | and /).includes(title)
}

/**
 * Builds the matrix from the workspace and lists each gap: an entry without an
 * owner, payload, export, example, site page, notes or notices, a payload that
 * installs another file or misses an import's item, notes that no longer name
 * the entry's files, and a helper the registry leaves out without saying why.
 */
export function buildMatrix(): { rows: MatrixRow[]; problems: string[] } {
  let catalog = JSON.parse(read('registry/catalog.json')) as Catalog
  let items = new Map(
    (JSON.parse(read('registry.json')) as { items: RegistryItem[] }).items.map((item) => [item.name, item]),
  )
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
      problems.push(`${entry.name}: registry.json ships no payload for it`)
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
      problems.push(`${helper.name}: registry.json leaves the helper out, and its note doesn't say why`)
    }
  }

  return { rows, problems }
}

const begin = '<!-- conformance-matrix:begin -->'
const end = '<!-- conformance-matrix:end -->'
export const reportPath = 'docs/conformance.md'

/** The matrix as the Markdown table docs/conformance.md shows between its markers. */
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

/** Replaces the matrix between the markers of `report` with `matrix`. */
export function withMatrix(report: string, matrix: string): string {
  let from = report.indexOf(begin)
  let to = report.indexOf(end)
  if (from === -1 || to < from) throw new Error(`${reportPath} needs the markers ${begin} and ${end}`)
  return report.slice(0, from) + matrix + report.slice(to + end.length)
}

if (import.meta.main) {
  let { rows, problems } = buildMatrix()
  for (let problem of problems) console.error(`✗ ${problem}`)
  if (process.argv.includes('--write')) {
    let path = new URL(reportPath, `file://${root}`)
    writeFileSync(path, withMatrix(readFileSync(path, 'utf8'), renderMatrix(rows)))
    console.log(`✓ Wrote the matrix of ${rows.length} entries to ${reportPath}`)
  } else {
    console.log(renderMatrix(rows))
  }
  process.exitCode = problems.length > 0 ? 1 : 0
}
