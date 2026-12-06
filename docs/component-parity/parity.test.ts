import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { checkChecklist, countResults, latestSweep, readChecklist, runParity, upstreamTotal } from './parity.ts'
import type { Inventory, Row, RowFile } from './parity.ts'

const folder = fileURLToPath(new URL('.', import.meta.url))

function route(url: string) {
  return { url, status: 200, index: true, sitemap: true }
}

const names = ['accordion', ...Array.from({ length: upstreamTotal - 1 }, (_, index) => `component-${index + 1}`)]

const inventory: Inventory = {
  checkedAt: '2026-12-02 16:50 Europe/Zurich',
  sources: {},
  alternates: {},
  components: names.map((name) => ({
    name,
    title: name,
    batch: batchOf(name),
    shadcn: route(`https://ui.shadcn.com/docs/components/base/${name}`),
    remixcn: route(`https://remixcn.com/docs/components/${name}/`),
  })),
  companions: [],
}

function row(name: string, overrides: Partial<Row> = {}): Row {
  return { name, result: 'not-started', summary: '', evidence: [], ...overrides }
}

function batchOf(name: string) {
  let index = names.indexOf(name)
  return index >= 0 && index < 4 ? 1 : 2
}

function files(edit: (rows: Row[]) => Row[] = (rows) => rows) {
  let all = edit(names.map((name) => row(name)))
  let batch = (number: number): RowFile => ({
    batch: number,
    ticket: `https://github.com/janhesters/remixcn/issues/${number}`,
    rows: all.filter((candidate) => batchOf(candidate.name) === number),
  })
  return [
    { file: 'rows/1.json', data: batch(1) },
    { file: 'rows/2.json', data: batch(2) },
  ]
}

const exists = (path: string) => path === 'accordion.md'

/** Runs `test` on a scratch copy of the repository's checklist, without the screenshot pairs. */
function withCopy(test: (copy: string) => void) {
  let copy = mkdtempSync(join(tmpdir(), 'parity-'))
  try {
    cpSync(folder, copy, { recursive: true, filter: (path) => basename(path) !== 'pairs' })
    test(copy)
  } finally {
    rmSync(copy, { recursive: true, force: true })
  }
}

function editRows(copy: string, batch: number, edit: (rows: Row[]) => Row[]) {
  let path = join(copy, 'rows', `${batch}.json`)
  let data = JSON.parse(readFileSync(path, 'utf8')) as RowFile
  writeFileSync(path, JSON.stringify({ ...data, rows: edit(data.rows) }))
}

function runIn(copy: string, args: string[]) {
  let out = ''
  let err = ''
  let code = runParity(copy, args, { out: (text) => (out += text), err: (text) => (err += text) })
  return { code, out, err }
}

describe('the component parity checklist', () => {
  it('holds one valid row for each of the 66 components', () => {
    let checklist = readChecklist(folder)
    assert.deepEqual(checkChecklist(checklist.inventory, checklist.files, checklist.exists), [])
  })

  it('links the latest sweep, which sits beside the checklist', () => {
    let run = runIn(folder, [])

    assert.ok(existsSync(join(folder, latestSweep)), `no ${latestSweep}`)
    assert.match(run.out, new RegExp(`docs/component-parity/${latestSweep.replace('.', '\\.')}\\n`))
  })

  it("links only files that exist from the latest sweep's record and its evidence", () => {
    let evidence = join(folder, 'evidence', latestSweep.replace(/\.md$/, ''))
    let pages = [
      join(folder, latestSweep),
      join(folder, '..', 'block-parity', latestSweep),
      ...readdirSync(evidence, { recursive: true, encoding: 'utf8' })
        .filter((file) => file.endsWith('.md'))
        .map((file) => join(evidence, file)),
    ]
    let broken = pages.flatMap((page) =>
      [...readFileSync(page, 'utf8').matchAll(/\]\(([^)\s]+)\)/g)]
        .map((match) => match[1])
        .filter((target) => !/^[a-z]+:/.test(target) && !target.startsWith('#'))
        .filter((target) => !existsSync(join(dirname(page), target.split('#')[0])))
        .map((target) => `${page.slice(folder.length)}: ${target}`),
    )

    assert.deepEqual(broken, [])
  })

  it('accepts a complete checklist', () => {
    assert.deepEqual(checkChecklist(inventory, files(), exists), [])
  })

  it('names a missing, a duplicate, an unknown and a misplaced row', () => {
    let problems = checkChecklist(
      inventory,
      files((rows) => [
        ...rows.filter((candidate) => candidate.name !== 'component-1' && candidate.name !== 'component-9'),
        row('component-2'),
        row('component-404'),
      ]),
      exists,
    )
    problems.push(
      ...checkChecklist(
        inventory,
        [
          { file: 'rows/1.json', data: { batch: 1, ticket: '', rows: [row('component-9')] } },
          ...files((rows) => rows.filter((candidate) => candidate.name !== 'component-9')),
        ],
        exists,
      ),
    )
    assert.deepEqual(problems, [
      'rows/1.json: component-2 also has a row in rows/1.json',
      "rows/2.json: component-404 isn't in the inventory",
      'component-1 has no row in batch #1',
      'component-9 has no row in batch #2',
      'rows/1.json: component-9 belongs to batch #2, not #1',
    ])
  })

  it('asks each result for the evidence it needs', () => {
    let problems = checkChecklist(
      inventory,
      files((rows) =>
        rows.map((candidate) => {
          if (candidate.name === 'accordion')
            return row('accordion', { result: 'pending', summary: 'Jumps.', evidence: ['accordion.md'] })
          if (candidate.name === 'component-1') return row('component-1', { result: 'same' })
          if (candidate.name === 'component-2')
            return row('component-2', { result: 'fixed', summary: 'Fixed.', evidence: ['gone.md'] })
          if (candidate.name === 'component-3') {
            return row('component-3', {
              result: 'justified',
              summary: 'Native.',
              evidence: ['https://example.com/shot.png'],
            })
          }
          return candidate
        }),
      ),
      exists,
    )
    assert.deepEqual(problems, [
      "rows/1.json accordion: a pending row links what's still open",
      'rows/1.json component-1: a same row needs a summary',
      'rows/1.json component-1: a same row needs evidence',
      'rows/1.json component-2: a fixed row links its fix',
      "rows/1.json component-2: gone.md doesn't exist",
      'rows/1.json component-3: https://example.com/shot.png is neither a repo-relative file nor a https://github.com/janhesters/remixcn/ link',
    ])
  })

  it('refuses Same and Fixed for a component whose page is missing or unreachable', () => {
    let broken: Inventory = {
      ...inventory,
      components: inventory.components.map((entry) => {
        if (entry.name === 'accordion') {
          return { ...entry, remixcn: { ...entry.remixcn, status: 404, index: false, sitemap: false } }
        }
        if (entry.name === 'component-1') {
          return { ...entry, shadcn: { ...entry.shadcn, index: false, sitemap: false } }
        }
        if (entry.name === 'component-2' || entry.name === 'component-3') {
          return {
            ...entry,
            shadcn: { ...entry.shadcn, status: 308, redirectsTo: 'https://ui.shadcn.com/docs/typeset' },
            note: entry.name === 'component-3' ? 'The comparable material is the pinned typography.mdx.' : undefined,
          }
        }
        if (entry.name === 'component-4') return { ...entry, remixcn: { ...entry.remixcn, status: 404 } }
        return entry
      }),
    }
    let verified = (name: string, result: 'same' | 'fixed') =>
      row(name, { result, summary: 'Matches.', evidence: ['accordion.md'], fix: ['accordion.md'] })
    let problems = checkChecklist(
      broken,
      files((rows) =>
        rows.map((candidate) => {
          if (candidate.name === 'accordion') return verified('accordion', 'same')
          if (candidate.name === 'component-1') return verified('component-1', 'fixed')
          if (candidate.name === 'component-2') return verified('component-2', 'same')
          if (candidate.name === 'component-3') return verified('component-3', 'same')
          if (candidate.name === 'component-4')
            return row('component-4', { result: 'unavailable', summary: 'Gone.', evidence: ['accordion.md'] })
          return candidate
        }),
      ),
      exists,
    )
    assert.deepEqual(problems, [
      'rows/1.json accordion: a same row needs a reachable RemixCN page, but answers 404',
      'rows/1.json component-1: a fixed row needs a reachable shadcn page, but is in neither the index nor the sitemap',
      'rows/1.json component-2: a same row needs a reachable shadcn page, but redirects to https://ui.shadcn.com/docs/typeset without a note on comparable material',
    ])
  })

  it('accepts a change to one batch file alone and prints the progress it makes', () => {
    withCopy((copy) => {
      let start = readChecklist(copy)
      let target = start.files[0].data.rows[0]
      let batch = start.inventory.components.find((entry) => entry.name === target.name)!.batch
      editRows(copy, batch, (rows) =>
        rows.map((candidate) => (candidate.name === target.name ? row(candidate.name) : candidate)),
      )
      let before = readChecklist(copy)
      assert.deepEqual(checkChecklist(before.inventory, before.files, before.exists), [])
      let totals = countResults(before.files.flatMap(({ data }) => data.rows))
      editRows(copy, batch, (rows) =>
        rows.map((candidate) =>
          candidate.name === target.name
            ? {
                ...candidate,
                result: 'pending',
                summary: 'It differs.',
                evidence: ['README.md'],
                findings: ['README.md'],
              }
            : candidate,
        ),
      )
      let readme = readFileSync(join(copy, 'README.md'), 'utf8')

      let run = runIn(copy, ['--table'])

      assert.equal(run.code, 0)
      assert.equal(run.err, '')
      assert.ok(
        run.out.startsWith(
          `Identical ${totals.identical} of 66. Not started ${totals.counts['not-started'] - 1}, Pending ${totals.counts.pending + 1},`,
        ),
      )
      let title = before.inventory.components.find((entry) => entry.name === target.name)!.title
      assert.match(run.out, new RegExp(`\\| ${title} \\|[^\\n]*\\| Pending \\|`))
      assert.equal(readFileSync(join(copy, 'README.md'), 'utf8'), readme)
    })
  })

  it('prints no progress when a Same row points to an unavailable page', () => {
    withCopy((copy) => {
      let inventoryPath = join(copy, 'inventory.json')
      let saved = JSON.parse(readFileSync(inventoryPath, 'utf8')) as Inventory
      saved.components[0].remixcn = { ...saved.components[0].remixcn, status: 404, index: false, sitemap: false }
      writeFileSync(inventoryPath, JSON.stringify(saved))
      editRows(copy, 235, (rows) =>
        rows.map((candidate, index) => (index === 0 ? { ...candidate, result: 'same' } : candidate)),
      )

      let run = runIn(copy, ['--table'])

      assert.equal(run.code, 1)
      assert.equal(run.out, '')
      assert.ok(run.err.includes('accordion: a same row needs a reachable RemixCN page, but answers 404'))
      assert.ok(!run.err.includes('Identical'))
    })
  })

  it('counts only Same and Fixed rows as identical', () => {
    let totals = countResults([
      row('a', { result: 'same' }),
      row('b', { result: 'fixed' }),
      row('c', { result: 'justified' }),
      row('d', { result: 'pending' }),
      row('e', { result: 'unavailable' }),
      row('f'),
    ])
    assert.equal(totals.total, 66)
    assert.equal(totals.identical, 2)
    assert.deepEqual(totals.counts, { 'not-started': 1, pending: 1, unavailable: 1, same: 1, fixed: 1, justified: 1 })
  })
})
