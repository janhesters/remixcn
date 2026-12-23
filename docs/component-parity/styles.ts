// Compares component pages on shadcn's Base UI docs and on RemixCN, in light
// and dark at 1280×800 and 390×844, with the records in styles/ (#1476): the
// main demo by computed style, the examples both sites have with their
// controls' targets and behavior, and the docs page around them. Someone runs
// it by hand, such as before a release. See README.md, "Recorded comparison".
//
// Usage: bun run parity:styles [<component> …] [--local | --remixcn <origin>] [--check | --write | --table]
//   without a mode   measures both sites and reports what moved since the
//                    records: shadcn's page and RemixCN's apart. Changes nothing.
//   --check          measures RemixCN alone, without any other site.
//   --write          with --local, measures both and rewrites the named
//                    components' records, and with all of them the docs pages'.
//                    New and changed differences come out unreviewed.
//   --from <folder>  with --write, reads the measurements an earlier run left
//                    in its --out folder instead of measuring again.
//   --shots <folder> writes pictures of both sites side by side instead: the
//                    pages and close-ups of the named components, or of the
//                    five pages whose pictures are checked in.
//   --table          prints the records' differences as Markdown, offline.
//                    --only fix or --only keep leaves out the others.
//   --local          serves dist/site, from `bun run build:site`, as RemixCN.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { availableParallelism, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import { createRequestListener } from 'remix/node-fetch-server'

import { createStaticSite } from '../../apps/docs/preview.ts'
import { measurePage } from './page-capture.ts'
import { createFileCache, createLimit, measureDemo } from './style-capture.ts'
import type { Identity } from './style-capture.ts'
import {
  checkCandidate,
  checkRecord,
  checkReference,
  combos,
  describeFinding,
  docsPages,
  readRecords,
  recordsFolder,
  refreshRecord,
  unreviewed,
  writeRecord,
} from './style-records.ts'
import type { SideStyles, StyleRecord } from './style-records.ts'
import { picturedPages, writeShots } from './style-shots.ts'
import { styleSpecs } from './style-specs.ts'
import type { Side, StyleSpec } from './style-specs.ts'
import { renderTable } from './style-table.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))

export async function serveLocal() {
  let site = join(root, 'dist/site')
  if (!existsSync(join(site, 'index.html'))) throw new Error('dist/site has no build: run `bun run build:site` first')
  let server = createServer(createRequestListener(createStaticSite(site)))
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  let { port } = server.address() as { port: number }
  return { origin: `http://127.0.0.1:${port}`, close: () => server.close() }
}

/** What one side measured of a component: its main demo and examples, and the docs page around them. */
export interface ComponentCapture {
  styles: SideStyles
  page: SideStyles
  identity?: Identity
  failures: string[]
}

type Options = Omit<Parameters<typeof measurePage>[0], 'spec' | 'side'>

/** Measures everything the records hold about a component on one side. */
export async function measureComponent(spec: StyleSpec, side: Side, options: Options): Promise<ComponentCapture> {
  let [demo, page] = await Promise.all([
    measureDemo({ ...options, spec, side }),
    measurePage({ ...options, spec, side }),
  ])
  let capture: ComponentCapture = {
    styles: {},
    page: {},
    identity: demo.identity,
    failures: [...demo.failures, ...page.failures],
  }
  for (let combo of combos) {
    capture.styles[combo] = { ...demo.styles[combo], ...page.examples[combo] }
    // The docs pages share one record, whose states are the pages.
    if (page.page[combo]) capture.page[combo] = { [spec.name]: page.page[combo]! }
  }
  return capture
}

/** What a measurement of RemixCN's page finds against the component's record and the docs pages'. */
export function checkComponent(records: Map<string, StyleRecord>, name: string, { styles, page }: ComponentCapture) {
  let record = records.get(name)
  let docs = records.get(docsPages)
  if (!record || !docs) return [`${name}: has no record`]
  return [
    ...checkCandidate(record, styles).map((finding) => describeFinding(name, finding)),
    ...checkCandidate(docs, page, { states: [name] }).map((finding) => describeFinding(docsPages, finding)),
  ]
}

function mergePages(captures: ComponentCapture[]) {
  let merged: SideStyles = {}
  for (let combo of combos) merged[combo] = Object.assign({}, ...captures.map(({ page }) => page[combo]))
  return merged
}

function pick({ url, style, build }: Identity) {
  return { url, style, build }
}

async function run() {
  let { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      local: { type: 'boolean', default: false },
      remixcn: { type: 'string', default: 'https://remixcn.com' },
      shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
      check: { type: 'boolean', default: false },
      write: { type: 'boolean', default: false },
      table: { type: 'boolean', default: false },
      only: { type: 'string' },
      from: { type: 'string' },
      shots: { type: 'string' },
      jobs: { type: 'string', default: String(Math.min(8, availableParallelism())) },
      out: { type: 'string', default: join(tmpdir(), 'parity-styles') },
    },
  })
  let unknown = positionals.filter((name) => !styleSpecs.some((spec) => spec.name === name))
  if (unknown.length) throw new Error(`No such component: ${unknown.join(', ')}`)
  let chosen = styleSpecs.filter((spec) => !positionals.length || positionals.includes(spec.name))
  mkdirSync(recordsFolder, { recursive: true })
  let records = new Map(readRecords().map((record) => [record.component, record]))

  if (values.table) {
    let { only } = values
    if (only !== undefined && only !== 'fix' && only !== 'keep') throw new Error('--only takes fix or keep')
    let names = [...chosen.map(({ name }) => name), ...(positionals.length ? [] : [docsPages])]
    let { markdown } = renderTable(
      names.flatMap((name) => records.get(name) ?? []),
      (name) => styleSpecs.find((spec) => spec.name === name)?.states.map((state) => state.name) ?? [],
      only,
    )
    process.stdout.write(`${markdown}\n`)
    return
  }

  let local = values.local ? await serveLocal() : null
  let origins = { shadcn: values.shadcn, remixcn: local?.origin ?? values.remixcn }
  // The record names the last commit of the sources dist/site is built from, so a rebase of other files keeps it.
  if (values.write && !local) throw new Error('--write needs --local, so the record can name the commit it measured')
  let git = (...args: string[]) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
  let sources = ['--', 'apps', 'packages', 'registry', 'skills', 'sources', 'bun.lock']
  let commit = `${git('log', '-1', '--format=%H', ...sources)}${git('status', '--porcelain', ...sources) && '-dirty'}`
  let from = values.from && resolve(values.from)
  let jobs = Number(values.jobs)
  // One browser draws every page's frames in turn, so a few browsers share the pages.
  let browsers = await Promise.all(Array.from({ length: from ? 1 : Math.ceil(jobs / 3) }, () => chromium.launch()))
  let version = `Chromium ${browsers[0].version()}`
  let cache = createFileCache()
  let limit = createLimit(jobs)
  if (values.shots) {
    let folder = resolve(values.shots)
    let pages = positionals.length ? chosen : chosen.filter(({ name }) => picturedPages.includes(name))
    try {
      let files = await Promise.all(
        pages.map((spec, index) =>
          writeShots({ browser: browsers[index % browsers.length], spec, origins, cache, limit, out: folder }),
        ),
      )
      process.stdout.write(`Wrote ${files.flat().length} pictures to ${folder}\n`)
    } finally {
      await Promise.all(browsers.map((browser) => browser.close()))
      local?.close()
    }
    return
  }
  let out = resolve(values.out)
  mkdirSync(out, { recursive: true })
  let failures: string[] = []
  let drift: string[] = []
  let findings: string[] = []
  let captures: Record<Side, ComponentCapture[]> = { shadcn: [], remixcn: [] }
  let capturedAt = new Date().toISOString().slice(0, 10)
  let write = (component: string, page: string, capture: Record<Side, ComponentCapture>, note?: string) => {
    let { shadcn, remixcn } = capture
    let next = refreshRecord(
      records.get(component),
      {
        component,
        shadcn: { ...pick(shadcn.identity!), capturedAt, ...(note && { note }) },
        remixcn: { url: new URL(page, 'https://remixcn.com').href, commit, capturedAt },
        browser: version,
      },
      shadcn.styles,
      remixcn.styles,
    )
    writeRecord(next)
    let open = next.differences.filter(({ reason }) => reason === unreviewed).length
    process.stdout.write(`${component}: ${next.differences.length} differences, ${open} unreviewed\n`)
  }
  try {
    await Promise.all(
      chosen.map(async (spec, index) => {
        let measure = async (side: Side) => {
          let file = `${spec.name}.${side}.json`
          if (from) return JSON.parse(readFileSync(join(from, file), 'utf8')) as ComponentCapture
          let own = side === 'remixcn' && local
          let browser = browsers[index % browsers.length]
          let options = { browser, origin: origins[side], limit, cache: own ? undefined : cache }
          let capture = await measureComponent(spec, side, options)
          writeFileSync(join(out, file), `${JSON.stringify(capture)}\n`)
          return capture
        }
        let [shadcn, remixcn] = await Promise.all([values.check ? null : measure('shadcn'), measure('remixcn')])
        let failed = [...(shadcn?.failures ?? []), ...remixcn.failures]
        failures.push(...failed)
        if (values.write && shadcn) {
          if (failed.length) return
          write(spec.name, spec.remixcnPath, { shadcn, remixcn }, spec.note)
          captures.shadcn.push(shadcn)
          captures.remixcn.push(remixcn)
          return
        }
        let record = records.get(spec.name)
        if (record) findings.push(...checkRecord(record).map((problem) => `${spec.name}: ${problem}`))
        let docs = records.get(docsPages)
        if (record && docs && shadcn && !shadcn.failures.length)
          drift.push(...checkReference(record, shadcn.styles), ...checkReference(docs, shadcn.page, [spec.name]))
        if (!remixcn.failures.length) findings.push(...checkComponent(records, spec.name, remixcn))
      }),
    )
    if (values.write && captures.shadcn.length === styleSpecs.length) {
      let [shadcn, remixcn] = [captures.shadcn, captures.remixcn].map((all) => ({
        ...all[0],
        styles: mergePages(all),
      }))
      shadcn.identity = { ...shadcn.identity!, url: new URL('/docs/components', values.shadcn).href }
      write(docsPages, '/docs/components/', { shadcn, remixcn })
    }
    if (!values.write && !positionals.length && records.has(docsPages))
      findings.push(...checkRecord(records.get(docsPages)!).map((problem) => `${docsPages}: ${problem}`))
  } finally {
    await Promise.all(browsers.map((browser) => browser.close()))
    local?.close()
  }
  let section = (title: string, lines: string[]) =>
    process.stdout.write(`\n${title}: ${lines.length}\n${lines.map((line) => `  ${line}\n`).join('')}`)
  section("Couldn't be measured", failures)
  if (!values.write) {
    if (!values.check) section("shadcn's page moved since its reference", drift)
    section("RemixCN's page doesn't match its record", findings)
  }
  process.stdout.write(`\nMeasured with ${version}. Every value is in ${out}\n`)
  if (failures.length || findings.length || drift.length) process.exitCode = 1
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await run()
