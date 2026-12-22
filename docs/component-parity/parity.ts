// The component parity checklist: reads the inventory and each batch's rows,
// checks that every canonical shadcn component has exactly one row with the
// evidence its result needs and that none with an outstanding difference
// counts as settled, and prints the progress, and with --table the whole
// checklist as Markdown, made from the rows on demand. Nothing it prints is
// checked in, so a batch changes only its own row file.
// Usage: node docs/component-parity/parity.ts [--table]
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { checkOutstanding, findingId, openByComponent, openComponents, readOutstanding } from './outstanding.ts'
import type { Finding, Outstanding } from './outstanding.ts'

export const results = ['not-started', 'pending', 'unavailable', 'same', 'fixed', 'justified'] as const
export type Result = (typeof results)[number]

export interface RouteCheck {
  url: string
  status: number
  /** Where a redirect ends, when the URL redirects. */
  redirectsTo?: string
  index: boolean
  sitemap: boolean
}

export interface InventoryEntry {
  name: string
  title: string
  batch: number
  shadcn: RouteCheck
  remixcn: RouteCheck
  note?: string
}

export interface Companion {
  name: string
  title: string
  batch: number
  remixcn: RouteCheck
  shadcn?: RouteCheck
  note: string
}

export interface Inventory {
  checkedAt: string
  sources: Record<string, { url: string; count: number }>
  /** The sitemap's routes of the other component libraries, counted once as their Base UI component. */
  alternates: Record<string, { count: number; withoutBase: string[] }>
  components: InventoryEntry[]
  companions: Companion[]
}

export interface Row {
  name: string
  result: Result
  /** What the evidence shows, in one or two plain sentences. */
  summary: string
  /** Repo-relative files, from this folder, or GitHub links. */
  evidence: string[]
  /** Open differences, such as the issue that tracks a gap. */
  findings?: string[]
  /** The tickets or PRs that fixed a difference. */
  fix?: string[]
}

export interface RowFile {
  batch: number
  ticket: string
  rows: Row[]
}

export interface Totals {
  total: number
  identical: number
  counts: Record<Result, number>
}

const github = 'https://github.com/janhesters/remixcn/'
export const upstreamTotal = 66

function checkLink(link: string, where: string, exists: (path: string) => boolean): string[] {
  if (link.startsWith(github)) return []
  if (/^[a-z]+:/i.test(link) || link.startsWith('/'))
    return [`${where}: ${link} is neither a repo-relative file nor a ${github} link`]
  let path = link.split('#')[0]
  return exists(path) ? [] : [`${where}: ${path} doesn't exist`]
}

/**
 * Why a route can't stand for its component: it doesn't answer 200, or
 * neither the index nor the sitemap lists it. A redirect counts only with
 * the entry's note on comparable material, as Typography's.
 */
function unreachable(check: RouteCheck, note?: string): string | null {
  let redirected = check.status >= 300 && check.status < 400 && Boolean(check.redirectsTo)
  if (redirected && !note) return `redirects to ${check.redirectsTo} without a note on comparable material`
  if (check.status !== 200 && !redirected) return `answers ${check.status}`
  if (!check.index && !check.sitemap) return 'is in neither the index nor the sitemap'
  return null
}

function checkRow(row: Row, file: string, exists: (path: string) => boolean, entry: InventoryEntry): string[] {
  let where = `${file} ${row.name}`
  let problems: string[] = []
  if (row.result === 'same' || row.result === 'fixed') {
    let reasons = [
      ['shadcn', unreachable(entry.shadcn, entry.note)],
      ['RemixCN', unreachable(entry.remixcn)],
    ] as const
    for (let [site, reason] of reasons) {
      if (reason) problems.push(`${where}: a ${row.result} row needs a reachable ${site} page, but ${reason}`)
    }
  }
  if (!results.includes(row.result)) problems.push(`${where}: unknown result ${String(row.result)}`)
  if (row.result !== 'not-started') {
    if (!row.summary?.trim()) problems.push(`${where}: a ${row.result} row needs a summary`)
    if (!row.evidence?.length) problems.push(`${where}: a ${row.result} row needs evidence`)
  }
  if (row.result === 'fixed' && !row.fix?.length) problems.push(`${where}: a fixed row links its fix`)
  if (row.result === 'pending' && !row.findings?.length)
    problems.push(`${where}: a pending row links what's still open`)
  for (let link of [...(row.evidence ?? []), ...(row.findings ?? []), ...(row.fix ?? [])]) {
    problems.push(...checkLink(link, where, exists))
  }
  return problems
}

/** Every problem with the inventory and the rows: missing, duplicate, unknown or misplaced rows, and evidence a result needs. */
export function checkChecklist(
  inventory: Inventory,
  files: { file: string; data: RowFile }[],
  exists: (path: string) => boolean,
): string[] {
  let problems: string[] = []
  let names = inventory.components.map((entry) => entry.name)
  let batches = new Map(inventory.components.map((entry) => [entry.name, entry.batch]))
  let entries = new Map(inventory.components.map((entry) => [entry.name, entry]))

  if (names.length !== upstreamTotal)
    problems.push(`the inventory lists ${names.length} components, not ${upstreamTotal}`)
  if (names[0] !== 'accordion') problems.push('the inventory starts with accordion')
  for (let name of new Set(names.filter((name, index) => names.indexOf(name) !== index))) {
    problems.push(`the inventory lists ${name} twice`)
  }
  for (let url of duplicates(inventory.components.map((entry) => entry.shadcn.url))) {
    problems.push(`the inventory maps ${url} twice`)
  }
  for (let companion of inventory.companions) {
    if (batches.has(companion.name)) problems.push(`${companion.name} is a companion and a component`)
  }

  let seen = new Map<string, string>()
  for (let { file, data } of files) {
    for (let row of data.rows) {
      let batch = batches.get(row.name)
      if (batch === undefined) {
        problems.push(`${file}: ${row.name} isn't in the inventory`)
        continue
      }
      if (seen.has(row.name)) problems.push(`${file}: ${row.name} also has a row in ${seen.get(row.name)}`)
      else seen.set(row.name, file)
      if (batch !== data.batch) problems.push(`${file}: ${row.name} belongs to batch #${batch}, not #${data.batch}`)
      problems.push(...checkRow(row, file, exists, entries.get(row.name)!))
    }
  }
  for (let name of names) {
    if (!seen.has(name)) problems.push(`${name} has no row in batch #${batches.get(name)}`)
  }
  return problems
}

/**
 * Every problem with the outstanding differences: their routing and
 * evidence, and each component whose row says it's settled while one is open.
 */
export function checkSettled(
  inventory: Inventory,
  files: { file: string; data: RowFile }[],
  outstanding: Outstanding,
  exists: (path: string) => boolean,
): string[] {
  let names = inventory.components.map((entry) => entry.name)
  let problems = checkOutstanding(outstanding, names, (link, where) => checkLink(link, where, exists))
  let open = openByComponent(outstanding, names)
  for (let { file, data } of files) {
    for (let row of data.rows) {
      let findings = open.get(row.name) ?? []
      if (!settledResults.includes(row.result) || !findings.length) continue
      problems.push(
        `${file} ${row.name}: a ${row.result} row has no outstanding differences, but these are open: ${byOwner(
          findings,
        )
          .map(([owner, ids]) => `${ids.join(', ')} in #${owner}`)
          .join('; ')}`,
      )
    }
  }
  return problems
}

/** The results that say nothing is left to do. */
const settledResults: Result[] = ['same', 'fixed', 'justified']

/** The findings' IDs under each issue that owns them, by issue. */
function byOwner(findings: Finding[]): [number, (number | string)[]][] {
  let owners = [...new Set(findings.map((finding) => finding.owner))].sort((a, b) => a - b)
  return owners.map((owner) => [owner, findings.filter((finding) => finding.owner === owner).map(findingId)])
}

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))]
}

/** The counts of each result. Only verified Same and Fixed rows count as identical. */
export function countResults(rows: Row[]): Totals {
  let counts = Object.fromEntries(results.map((result) => [result, 0])) as Record<Result, number>
  for (let row of rows) counts[row.result]++
  return { total: upstreamTotal, identical: counts.same + counts.fixed, counts }
}

const labels: Record<Result, string> = {
  'not-started': 'Not started',
  pending: 'Pending',
  unavailable: 'Unavailable',
  same: 'Same',
  fixed: 'Fixed',
  justified: 'Differs: Remix or accessibility',
}

function percent(part: number, whole: number) {
  return `${Math.round((part / whole) * 1000) / 10}%`
}

function route(check: RouteCheck) {
  let path = new URL(check.url).pathname
  let status = check.redirectsTo ? `${check.status} to ${new URL(check.redirectsTo).pathname}` : String(check.status)
  let listed = [check.index ? 'index' : '', check.sitemap ? 'sitemap' : ''].filter(Boolean).join(', ') || 'not listed'
  return `[${path}](${check.url}) (${status}; ${listed})`
}

function cell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}

/** Links each file by its path and each GitHub link by its issue or PR number. */
function links(list: string[] = []) {
  return list
    .map((link) => {
      if (!link.startsWith(github)) return `[${link}](${link})`
      let short = link
        .replace(github, '')
        .replace(/^issues\/(\d+)/, '#$1')
        .replace(/^pull\/(\d+)/, 'PR #$1')
      return `[${short}](${link})`
    })
    .join(', ')
}

function issueLink(issue: number) {
  return `[#${issue}](${github}issues/${issue})`
}

/** Each owning issue with the findings a component waits for there. */
function outstandingLinks(findings: Finding[]) {
  return byOwner(findings)
    .map(([owner, ids]) => `${issueLink(owner)} (${ids.map((id) => cell(String(id))).join(', ')})`)
    .join(', ')
}

/** The evidence and fixes of what's settled in a finding. */
function settledBy(finding: Finding, { resolved }: Outstanding) {
  let rows = resolved
    .filter(({ issue }) => finding.owner === issue)
    .flatMap(({ rows }) => rows.filter((row) => row.finding === findingId(finding)))
  let list = rows.map((row) => `${row.outcome}: ${links([...row.evidence, ...(row.fix ?? [])])}`)
  return list.length ? ` (${list.join('; ')})` : ''
}

/** The aggregate of the latest sweep over every component and block (#410), beside this file. */
export const latestSweep = 'sweep-410.md'

/** The progress and the checklist as Markdown, in the inventory's order. */
export function renderChecklist(
  inventory: Inventory,
  files: { file: string; data: RowFile }[],
  outstanding: Outstanding,
): string {
  let names = inventory.components.map((entry) => entry.name)
  let open = openByComponent(outstanding, names)
  let rows = new Map(files.flatMap(({ data }) => data.rows.map((row) => [row.name, row])))
  let totals = countResults([...rows.values()])
  let lines = [
    `**Identical: ${totals.identical} of ${totals.total}** (${percent(totals.identical, totals.total)}), counting verified Same and Fixed rows.`,
    '',
    '| Result | Rows |',
    '| --- | ---: |',
    ...results.map((result) => `| ${labels[result]} | ${totals.counts[result]} |`),
    `| **Total** | **${totals.total}** |`,
    '',
    `The latest sweep of every component and block: [${latestSweep}](${latestSweep}).`,
    '',
    `Inventory checked ${inventory.checkedAt}: ${Object.values(inventory.sources)
      .map((source) => `[${new URL(source.url).host}${new URL(source.url).pathname}](${source.url}) ${source.count}`)
      .join(', ')}. ${Object.entries(inventory.alternates)
      .map(
        ([library, { count, withoutBase }]) =>
          `${count} ${library} routes count once, as their Base UI row${withoutBase.length ? `, apart from ${withoutBase.join(', ')}, which has no Base UI page of its own` : ''}`,
      )
      .join('; ')}.`,
    '',
    '| # | Component | shadcn Base UI | RemixCN | Batch | Result | Evidence | Open |',
    '| ---: | --- | --- | --- | --- | --- | --- | --- |',
    ...inventory.components.map((entry, index) => {
      let row = rows.get(entry.name)
      let result = row ? labels[row.result] : 'No row'
      let note = entry.note ? ` ${entry.note}` : ''
      return `| ${index + 1} | ${entry.title} | ${route(entry.shadcn)}${cell(note)} | ${route(entry.remixcn)} | [#${entry.batch}](${github}issues/${entry.batch}) | ${result} | ${links(row?.evidence)} | ${[links(row?.findings), outstandingLinks(open.get(entry.name) ?? [])].filter(Boolean).join('; ')} |`
    }),
    '',
    'RemixCN-only companion pages, outside the 66:',
    '',
    '| Page | RemixCN | Upstream | Batch | Note |',
    '| --- | --- | --- | --- | --- |',
    ...inventory.companions.map(
      (companion) =>
        `| ${companion.title} | ${route(companion.remixcn)} | ${companion.shadcn ? route(companion.shadcn) : 'None'} | [#${companion.batch}](${github}issues/${companion.batch}) | ${cell(companion.note)} |`,
    ),
    '',
    `Outstanding differences: the numbers are rows of [the earlier decisions](prior-decisions.md#decisions), and the names measured differences.`,
    '',
    '| Finding | Part | Kind | Owner | Open on | Settled |',
    '| --- | --- | --- | --- | --- | --- |',
    ...outstanding.findings.map((finding) => {
      let affected = finding.outside ? 1 : finding.components === 'all' ? names.length : finding.components!.length
      let left = openComponents(finding, outstanding, names)
      let where =
        left.length === 0 ? 'None' : (finding.outside ?? (left.length === names.length ? 'All' : left.join(', ')))
      let kind = finding.condition ? `${finding.kind}: ${finding.condition}` : finding.kind
      return `| ${cell(String(findingId(finding)))} | ${cell(finding.part)} | ${cell(kind)} | ${issueLink(finding.owner)} | ${where} | ${affected - left.length} of ${affected}${settledBy(finding, outstanding)} |`
    }),
  ]
  return lines.join('\n')
}

export function readChecklist(folder: string) {
  let inventory = JSON.parse(readFileSync(join(folder, 'inventory.json'), 'utf8')) as Inventory
  let files = readdirSync(join(folder, 'rows'))
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => ({
      file: `rows/${file}`,
      data: JSON.parse(readFileSync(join(folder, 'rows', file), 'utf8')) as RowFile,
    }))
  return {
    inventory,
    files,
    outstanding: readOutstanding(folder),
    exists: (path: string) => existsSync(join(folder, path)),
  }
}

/**
 * Runs the command on a checklist folder: checks it first, and only a
 * checklist without problems gets its totals printed and, with `--table`,
 * the progress and the checklist as Markdown. Returns the exit code.
 */
export function runParity(
  folder: string,
  args: string[],
  io: { out: (text: string) => void; err: (text: string) => void },
): number {
  let unknown = args.filter((arg) => arg !== '--table')
  if (unknown.length) {
    io.err(`✗ Unknown option ${unknown.join(' ')}. Usage: bun run parity [--table]\n`)
    return 1
  }
  let { inventory, files, outstanding, exists } = readChecklist(folder)
  let problems = [...checkChecklist(inventory, files, exists), ...checkSettled(inventory, files, outstanding, exists)]
  if (problems.length) {
    for (let problem of problems) io.err(`✗ ${problem}\n`)
    io.err("The checklist has problems, so its progress isn't printed.\n")
    return 1
  }
  let totals = countResults(files.flatMap(({ data }) => data.rows))
  io.out(
    `Identical ${totals.identical} of ${totals.total}. ${results.map((result) => `${labels[result]} ${totals.counts[result]}`).join(', ')}.\n`,
  )
  let names = inventory.components.map((entry) => entry.name)
  let left = outstanding.findings.filter((finding) => openComponents(finding, outstanding, names).length)
  let count = (kind: Finding['kind']) => left.filter((finding) => finding.kind === kind).length
  let held = [...openByComponent(outstanding, names).values()].filter((findings) => findings.length).length
  io.out(
    `Outstanding on ${held} of ${totals.total}: ${count('fix')} fixes, ${count('conditional')} conditional and ${count('keep')} kept differences without evidence yet.\n`,
  )
  io.out(`The latest sweep of every component and block, with its findings: docs/component-parity/${latestSweep}\n`)
  if (args.includes('--table')) io.out(`\n${renderChecklist(inventory, files, outstanding)}\n`)
  return 0
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let folder = fileURLToPath(new URL('.', import.meta.url))
  let code = runParity(folder, process.argv.slice(2), {
    out: (text) => process.stdout.write(text),
    err: (text) => process.stderr.write(text),
  })
  if (code) process.exit(code)
}
