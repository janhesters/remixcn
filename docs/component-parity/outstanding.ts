// The outstanding differences: which component each row of
// prior-decisions.md, and each difference the catalog comparison measured,
// still holds back, and the issue that owns it. outstanding.json holds the
// routing, and resolved/<issue>.json what an issue settled, with its
// evidence, so a fix changes only its own file and a shared difference stays
// open on every component without evidence.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const kinds = ['fix', 'conditional', 'keep'] as const

export interface Finding {
  /** The row of prior-decisions.md. A measured difference has `measured` instead. */
  decision?: number
  /** The measured difference's ID in the comparison's records. */
  measured?: string
  /** The issue that settles it. */
  owner: number
  /** `fix` changes RemixCN, `conditional` waits for `condition`, and `keep` waits for evidence that the difference may stay. */
  kind: (typeof kinds)[number]
  part: string
  condition?: string
  /** The components whose page shows it. */
  components?: string[] | 'all'
  /** What it's about instead, when that's none of the 66. */
  outside?: string
  /** The components a report or an example suggests, without the difference, and why. */
  unaffected?: { components: string[]; reason: string; evidence: string[] }[]
  /** A measured difference's record. */
  evidence?: string[]
}

export interface Resolution {
  /** The finding's `decision` or `measured`. */
  finding: number | string
  /** The components measured without the difference, or with a kept one. A finding outside the 66 leaves it out. */
  components?: string[] | 'all'
  outcome: 'fixed' | 'kept'
  summary: string
  evidence: string[]
  fix?: string[]
}

export interface Decision {
  /** Whether it recommends a fix. */
  fix: boolean
  /** Whether it recommends to keep something, also beside a fix. */
  keep: boolean
  /** The components whose reports it cites. */
  cites: string[]
}

export interface Outstanding {
  findings: Finding[]
  resolved: { file: string; issue: number; rows: Resolution[] }[]
  /** Each row of prior-decisions.md. */
  decisions: Map<number, Decision>
}

type CheckLink = (link: string, where: string) => string[]

const outsideKey = ''

export function findingId(finding: Finding): number | string {
  return finding.decision ?? finding.measured ?? 'without an ID'
}

function settles(resolution: Resolution, issue: number, finding: Finding) {
  return resolution.finding === findingId(finding) && finding.owner === issue
}

function expand(components: string[] | 'all' | undefined, all: string[]) {
  return components === 'all' ? all : (components ?? [])
}

/** The components a finding still holds back, or `['']` for an open one outside the 66. */
export function openComponents(finding: Finding, { resolved }: Outstanding, names: string[]): string[] {
  let affected = finding.outside ? [outsideKey] : expand(finding.components, names)
  let settled = new Set(
    resolved.flatMap(({ issue, rows }) =>
      rows
        .filter((row) => settles(row, issue, finding))
        .flatMap((row) => (finding.outside ? [outsideKey] : expand(row.components, affected))),
    ),
  )
  return affected.filter((name) => !settled.has(name))
}

/** Each component's open findings, for the 66 only. */
export function openByComponent(outstanding: Outstanding, names: string[]): Map<string, Finding[]> {
  let open = new Map<string, Finding[]>(names.map((name) => [name, []]))
  for (let finding of outstanding.findings) {
    for (let name of openComponents(finding, outstanding, names)) open.get(name)?.push(finding)
  }
  return open
}

function repeated<Value>(values: Value[]): Value[] {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))]
}

function checkFinding(finding: Finding, names: string[], decisions: Outstanding['decisions'], checkLink: CheckLink) {
  let where = `outstanding.json ${findingId(finding)}`
  let problems: string[] = []
  if ((finding.decision === undefined) === (finding.measured === undefined))
    problems.push(`${where}: a finding names either its decision or its measured difference`)
  if (finding.decision !== undefined) {
    let decision = decisions.get(finding.decision)
    if (!decision) problems.push(`${where}: prior-decisions.md has no such row`)
    else if (decision.fix && !decision.keep && finding.kind === 'keep')
      problems.push(`${where}: prior-decisions.md recommends a fix, so it can't be a keep`)
  }
  if (finding.measured !== undefined && !finding.evidence?.length)
    problems.push(`${where}: a measured finding links its record`)
  if (!kinds.includes(finding.kind)) problems.push(`${where}: unknown kind ${String(finding.kind)}`)
  if (!finding.part?.trim()) problems.push(`${where}: a finding names its part`)
  if (finding.kind === 'conditional' && !finding.condition?.trim())
    problems.push(`${where}: a conditional finding says what decides it`)
  if (!Number.isInteger(finding.owner)) problems.push(`${where}: a finding needs an owning issue`)
  if (Boolean(finding.outside) === Boolean(finding.components?.length))
    problems.push(`${where}: a finding names its components or what it's about outside the 66`)
  let listed = expand(finding.components, names)
  for (let name of listed.filter((name) => !names.includes(name)))
    problems.push(`${where}: ${name} isn't in the inventory`)
  for (let name of repeated(listed)) problems.push(`${where}: lists ${name} twice`)
  for (let { components, reason, evidence } of finding.unaffected ?? []) {
    if (!components.length || !reason?.trim() || !evidence?.length)
      problems.push(`${where}: unaffected components need a reason and evidence`)
    for (let name of components.filter((name) => !names.includes(name)))
      problems.push(`${where}: ${name} isn't in the inventory`)
    for (let name of components.filter((name) => listed.includes(name)))
      problems.push(`${where}: lists ${name} as affected and unaffected`)
    for (let link of evidence ?? []) problems.push(...checkLink(link, where))
  }
  for (let link of finding.evidence ?? []) problems.push(...checkLink(link, where))
  return problems
}

/** The components whose reports a decision cites, that no finding of it lists as affected or unaffected. */
function unaccounted(cites: string[], findings: Finding[], names: string[]) {
  if (findings.some((finding) => finding.outside)) return []
  let accounted = findings.flatMap((finding) => [
    ...expand(finding.components, names),
    ...(finding.unaffected ?? []).flatMap(({ components }) => components),
  ])
  return cites.filter((name) => names.includes(name) && !accounted.includes(name))
}

function checkResolution(row: Resolution, file: string, finding: Finding, names: string[], checkLink: CheckLink) {
  let where = `${file} ${row.finding}`
  let problems: string[] = []
  if (row.outcome !== 'fixed' && row.outcome !== 'kept')
    problems.push(`${where}: unknown outcome ${String(row.outcome)}`)
  if (!row.summary?.trim()) problems.push(`${where}: a resolution needs a summary`)
  if (!row.evidence?.some((link) => !/^[a-z]+:/i.test(link)))
    problems.push(`${where}: a resolution needs evidence in this repository`)
  if (row.outcome === 'fixed' && !row.fix?.length) problems.push(`${where}: a fixed finding links its fix`)
  if (row.outcome === 'kept' && finding.kind === 'fix')
    problems.push(`${where}: a fix can't be kept. Change its kind in outstanding.json first`)
  if (!finding.outside && !row.components?.length) problems.push(`${where}: a resolution names its components`)
  let affected = expand(finding.components, names)
  for (let name of expand(row.components, affected).filter((name) => !affected.includes(name)))
    problems.push(`${where}: ${name} isn't one of the finding's components`)
  for (let link of [...(row.evidence ?? []), ...(row.fix ?? [])]) problems.push(...checkLink(link, where))
  return problems
}

/** Every problem with the routing and the resolutions, such as an earlier decision nobody owns. */
export function checkOutstanding(outstanding: Outstanding, names: string[], checkLink: CheckLink): string[] {
  let { findings, resolved, decisions } = outstanding
  let problems = findings.flatMap((finding) => checkFinding(finding, names, decisions, checkLink))
  for (let [decision, { fix, keep, cites }] of decisions) {
    let routed = findings.filter((finding) => finding.decision === decision)
    if (!routed.length) {
      problems.push(`outstanding.json: row ${decision} of prior-decisions.md has no owner`)
      continue
    }
    if (fix && keep && routed.every((finding) => finding.kind === 'keep'))
      problems.push(`outstanding.json ${decision}: prior-decisions.md recommends a fix, so it can't only be kept`)
    for (let name of unaccounted(cites, routed, names))
      problems.push(
        `outstanding.json ${decision}: cites ${name}'s report, but lists it as neither affected nor unaffected`,
      )
  }
  let keys = findings.map((finding) => `${findingId(finding)} for #${finding.owner}`)
  for (let key of repeated(keys)) problems.push(`outstanding.json: lists ${key} twice`)
  for (let { file, issue, rows } of resolved) {
    for (let row of rows) {
      let finding = findings.find((candidate) => settles(row, issue, candidate))
      if (finding) problems.push(...checkResolution(row, file, finding, names, checkLink))
      else problems.push(`${file} ${row.finding}: #${issue} owns no such finding`)
    }
  }
  return problems
}

/** The components a row's links name, by their report, such as `input.md`, or their section in a batch's report. */
function citedComponents(line: string) {
  let links = [...line.matchAll(/\]\((?:rows\/[^)#]+\.md#([a-z-]+)|([a-z-]+)\.md(?:#[^)]*)?)\)/g)]
  return [...new Set(links.map((match) => match[1] ?? match[2]))]
}

/** Reads the numbered rows of prior-decisions.md: what each recommends and whose reports it cites. */
export function readDecisions(markdown: string): Outstanding['decisions'] {
  let rows = markdown.split('\n').filter((line) => /^\| \d+ \|/.test(line))
  return new Map(
    rows.map((line) => {
      let cells = line.split(/(?<!\\)\|/).map((text) => text.trim())
      let recommendation = cells.at(-2)!
      let decision = {
        fix: recommendation.includes('**Fix'),
        keep: recommendation.includes('**Keep'),
        cites: citedComponents(line),
      }
      return [Number(cells[1]), decision]
    }),
  )
}

export function readOutstanding(folder: string): Outstanding {
  let { findings } = JSON.parse(readFileSync(join(folder, 'outstanding.json'), 'utf8')) as { findings: Finding[] }
  let settled = join(folder, 'resolved')
  let files = existsSync(settled) ? readdirSync(settled).filter((file) => file.endsWith('.json')) : []
  return {
    findings,
    resolved: files.sort().map((file) => ({
      file: `resolved/${file}`,
      issue: Number.parseInt(file, 10),
      rows: (JSON.parse(readFileSync(join(settled, file), 'utf8')) as { rows: Resolution[] }).rows,
    })),
    decisions: readDecisions(readFileSync(join(folder, 'prior-decisions.md'), 'utf8')),
  }
}
