import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { openByComponent, readDecisions } from './outstanding.ts'
import type { Decision, Finding, Outstanding, Resolution } from './outstanding.ts'
import {
  checkChecklist,
  checkSettled,
  countResults,
  latestSweep,
  readChecklist,
  runParity,
  upstreamTotal,
} from './parity.ts'
import type { Inventory, Row, RowFile } from './parity.ts'
import { specs } from './specs.ts'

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

const issue = 'https://github.com/janhesters/remixcn/issues/7'

function decision(overrides: Partial<Decision> = {}): Decision {
  return { fix: true, keep: false, cites: [], ...overrides }
}

/** A tracker whose one shared fix, row 24, holds back accordion and component-1. */
function tracker(overrides: { finding?: Partial<Finding>; resolved?: Partial<Resolution>[] } = {}): Outstanding {
  return {
    findings: [
      {
        decision: 24,
        owner: 7,
        kind: 'fix',
        part: 'Size',
        components: ['accordion', 'component-1'],
        ...overrides.finding,
      },
    ],
    resolved: (overrides.resolved ?? []).map((resolution) => ({
      file: 'resolved/7.json',
      issue: 7,
      rows: [
        {
          finding: 24,
          components: ['accordion'],
          outcome: 'fixed',
          summary: 'Both are 32px tall.',
          evidence: ['accordion.md'],
          fix: [issue],
          ...resolution,
        },
      ],
    })),
    decisions: new Map([[24, decision()]]),
  }
}

/** The checklist with these results, each with the evidence it needs. */
function withResults(settled: Record<string, Row['result']>) {
  return files((rows) =>
    rows.map((candidate) =>
      settled[candidate.name]
        ? row(candidate.name, {
            result: settled[candidate.name],
            summary: 'Matches.',
            evidence: ['accordion.md'],
            fix: [issue],
          })
        : candidate,
    ),
  )
}

/** Runs `test` on a scratch copy of the repository's checklist, beside the block records it links, without the screenshot pairs. */
function withCopy(test: (copy: string) => void) {
  let root = mkdtempSync(join(tmpdir(), 'parity-'))
  let copy = join(root, 'component-parity')
  try {
    symlinkSync(join(folder, '..', 'block-parity'), join(root, 'block-parity'))
    cpSync(folder, copy, { recursive: true, filter: (path) => basename(path) !== 'pairs' })
    test(copy)
  } finally {
    rmSync(root, { recursive: true, force: true })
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

  it('routes every earlier decision and settles no component with an open difference', () => {
    let checklist = readChecklist(folder)

    assert.ok(checklist.outstanding.decisions.size > 0)
    assert.deepEqual(checkSettled(checklist.inventory, checklist.files, checklist.outstanding, checklist.exists), [])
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

  it('refuses to settle a component while a fix is open', () => {
    let settled = withResults({ accordion: 'same', 'component-1': 'fixed', 'component-2': 'same' })

    assert.deepEqual(checkSettled(inventory, settled, tracker(), exists), [
      'rows/1.json accordion: a same row has no outstanding differences, but these are open: 24 in #7',
      'rows/1.json component-1: a fixed row has no outstanding differences, but these are open: 24 in #7',
    ])
    assert.deepEqual(checkSettled(inventory, withResults({ accordion: 'justified' }), tracker(), exists), [
      'rows/1.json accordion: a justified row has no outstanding differences, but these are open: 24 in #7',
    ])
  })

  it('holds a component back for an unmeasured condition or kept difference too', () => {
    let settled = withResults({ accordion: 'same' })
    let open: Partial<Finding>[] = [
      { kind: 'conditional', condition: 'The comparison still measures it.' },
      { kind: 'keep' },
    ]

    for (let finding of open) {
      let outstanding = { ...tracker({ finding }), decisions: new Map([[24, decision({ fix: false, keep: true })]]) }
      assert.deepEqual(checkSettled(inventory, settled, outstanding, exists), [
        'rows/1.json accordion: a same row has no outstanding differences, but these are open: 24 in #7',
      ])
    }
  })

  it('settles a shared fix only on the components with evidence', () => {
    let outstanding = tracker({ resolved: [{}] })

    assert.deepEqual(checkSettled(inventory, withResults({ accordion: 'same' }), outstanding, exists), [])
    assert.deepEqual(checkSettled(inventory, withResults({ 'component-1': 'same' }), outstanding, exists), [
      'rows/1.json component-1: a same row has no outstanding differences, but these are open: 24 in #7',
    ])
    let open = openByComponent(outstanding, names)
    assert.equal(open.get('accordion')!.length, 0)
    assert.equal(open.get('component-1')!.length, 1)
  })

  it('still asks for the evidence of a result once the last fix is settled', () => {
    let outstanding = tracker({ resolved: [{ components: 'all' }] })
    let bare = files((rows) =>
      rows.map((candidate) => (candidate.name === 'accordion' ? row('accordion', { result: 'same' }) : candidate)),
    )

    assert.deepEqual(checkSettled(inventory, bare, outstanding, exists), [])
    assert.deepEqual(checkChecklist(inventory, bare, exists), [
      'rows/1.json accordion: a same row needs a summary',
      'rows/1.json accordion: a same row needs evidence',
    ])
  })

  it('refuses a resolution without evidence in the repository, its fix or an owned finding', () => {
    let problems = (resolved: Partial<Resolution>) =>
      checkSettled(inventory, files(), tracker({ resolved: [resolved] }), exists)

    assert.deepEqual(problems({ evidence: [issue] }), [
      'resolved/7.json 24: a resolution needs evidence in this repository',
    ])
    assert.deepEqual(problems({ evidence: ['gone.md'], fix: [] }), [
      'resolved/7.json 24: a fixed finding links its fix',
      "resolved/7.json 24: gone.md doesn't exist",
    ])
    assert.deepEqual(problems({ outcome: 'kept' }), [
      "resolved/7.json 24: a fix can't be kept. Change its kind in outstanding.json first",
    ])
    assert.deepEqual(problems({ components: ['component-2'] }), [
      "resolved/7.json 24: component-2 isn't one of the finding's components",
    ])
    assert.deepEqual(problems({ finding: 25 }), ['resolved/7.json 25: #7 owns no such finding'])
  })

  it('refuses an earlier decision without an owner and a fix listed as kept', () => {
    let unrouted = { ...tracker(), findings: [] }

    assert.deepEqual(checkSettled(inventory, files(), unrouted, exists), [
      'outstanding.json: row 24 of prior-decisions.md has no owner',
    ])
    assert.deepEqual(checkSettled(inventory, files(), tracker({ finding: { kind: 'keep' } }), exists), [
      "outstanding.json 24: prior-decisions.md recommends a fix, so it can't be a keep",
    ])
  })

  it('takes a measured difference with its record', () => {
    let measured = (evidence: string[]) => ({
      ...tracker({ finding: { decision: undefined, measured: 'accordion rest trigger gap', evidence } }),
      decisions: new Map(),
    })

    assert.deepEqual(checkSettled(inventory, withResults({ accordion: 'same' }), measured(['accordion.md']), exists), [
      'rows/1.json accordion: a same row has no outstanding differences, but these are open: accordion rest trigger gap in #7',
    ])
    assert.deepEqual(checkSettled(inventory, files(), measured([]), exists), [
      'outstanding.json accordion rest trigger gap: a measured finding links its record',
    ])
  })

  it('asks for each component whose report a decision cites, or why it stays out', () => {
    let cited = (finding: Partial<Finding>) => ({
      ...tracker({ finding }),
      decisions: new Map([[24, decision({ cites: ['accordion', 'component-2'] })]]),
    })
    let unaffected = { components: ['component-2'], reason: 'Its report is about another part.' }

    assert.deepEqual(checkSettled(inventory, files(), cited({}), exists), [
      "outstanding.json 24: cites component-2's report, but lists it as neither affected nor unaffected",
    ])
    assert.deepEqual(
      checkSettled(inventory, files(), cited({ unaffected: [{ ...unaffected, evidence: ['accordion.md'] }] }), exists),
      [],
    )
    assert.deepEqual(
      checkSettled(inventory, files(), cited({ unaffected: [{ ...unaffected, evidence: [] }] }), exists),
      ['outstanding.json 24: unaffected components need a reason and evidence'],
    )
  })

  it('keeps part of a decision only beside the fix it also recommends', () => {
    let mixed = new Map([[24, decision({ keep: true })]])
    let kept = tracker({ finding: { kind: 'keep', owner: 8 } }).findings

    assert.deepEqual(
      checkSettled(
        inventory,
        files(),
        { ...tracker(), findings: [...tracker().findings, ...kept], decisions: mixed },
        exists,
      ),
      [],
    )
    assert.deepEqual(checkSettled(inventory, files(), { ...tracker(), findings: kept, decisions: mixed }, exists), [
      "outstanding.json 24: prior-decisions.md recommends a fix, so it can't only be kept",
    ])
  })

  it("holds Spinner back for Input Group's disabled fill until Spinner itself is measured", () => {
    let { inventory: real, outstanding } = readChecklist(folder)
    let components = real.components.map((entry) => entry.name)
    let fill = outstanding.findings.find((finding) => finding.decision === 16)!
    let measured: Resolution = {
      finding: 16,
      components: ['input', 'textarea', 'input-group', 'combobox'],
      outcome: 'fixed',
      summary: 'A disabled field has the muted fill.',
      evidence: ['input.md'],
      fix: [issue],
    }
    let others = outstanding.resolved.filter(({ issue }) => issue !== fill.owner)
    let resolved = [...others, { file: 'resolved/1487.json', issue: fill.owner, rows: [measured] }]

    let open = openByComponent({ ...outstanding, resolved }, components)

    assert.ok(!open.get('input-group')!.includes(fill))
    assert.ok(open.get('spinner')!.includes(fill))
  })

  it("holds back every component with a right-to-left preview on the reference for the preview's language controls", () => {
    let { inventory: real, outstanding } = readChecklist(folder)
    let components = real.components.map((entry) => entry.name)
    let controls = outstanding.findings.find((finding) => finding.decision === 42)!
    let paired = specs
      .filter((spec) => spec.examples.some((example) => example.id === 'rtl' && example.shadcn))
      .map((spec) => spec.name)
    // Direction's lead is shadcn's Arabic card, so no example of it is named rtl.
    let reference = [...paired, 'direction']
    let excluded = controls.unaffected!.flatMap((group) => group.components)

    assert.ok(paired.includes('chart') && paired.includes('carousel'))
    assert.deepEqual(
      reference.filter((name) => !controls.components!.includes(name)),
      [],
    )
    assert.deepEqual([...controls.components!, ...excluded].sort(), [...components].sort())
  })

  it('reads what the numbered decisions recommend and whose reports they cite', () => {
    let table = [
      '| # | Part | Source | Recommendation and reason |',
      '| --- | --- | --- | --- |',
      '| 1 | Border \\| ring | [Input](input.md#findings), [Card](rows/245-batch.md#card) | **Keep** until decided. **Fix** the fill |',
      '| 2 | Fix | [Guide](../../AGENTS.md#styling) | **Keep** the fix |',
    ].join('\n')

    assert.deepEqual(
      [...readDecisions(table)],
      [
        [1, { fix: true, keep: true, cites: ['input', 'card'] }],
        [2, { fix: false, keep: true, cites: [] }],
      ],
    )
  })

  it('prints no progress when a row settles a component with an open difference', () => {
    withCopy((copy) => {
      rmSync(join(copy, 'resolved', '1479.json'))
      editRows(copy, 235, (rows) =>
        rows.map((candidate) =>
          candidate.name === 'aspect-ratio' ? { ...candidate, result: 'justified' } : candidate,
        ),
      )

      let run = runIn(copy, ['--table'])

      assert.equal(run.code, 1)
      assert.equal(run.out, '')
      assert.match(
        run.err,
        /aspect-ratio: a justified row has no outstanding differences, but these are open: [^\n]*\d+ in #\d+/,
      )
    })
  })

  it('lists what each component waits for and what each finding still holds back', () => {
    withCopy((copy) => {
      for (let file of readdirSync(join(copy, 'rows')).filter((name) => name.endsWith('.json')))
        editRows(copy, Number.parseInt(file), (rows) =>
          rows.map((candidate) => ({ ...candidate, result: 'pending', findings: [issue] })),
        )
      writeFileSync(
        join(copy, 'resolved', '1482.json'),
        JSON.stringify({
          rows: [
            {
              finding: 39,
              components: ['accordion'],
              outcome: 'fixed',
              summary: 'The frames match.',
              evidence: ['accordion.md'],
              fix: [issue],
            },
          ],
        }),
      )

      let table = runIn(copy, ['--table']).out

      let line = (start: string) => table.split('\n').find((text) => text.startsWith(start))!
      assert.ok(!line('| 1 | Accordion |').includes('issues/1482)'))
      assert.ok(line('| 2 | Alert |').includes('[#1482](https://github.com/janhesters/remixcn/issues/1482) (39)'))
      assert.match(line('| 39 | Preview frame |'), /\| 1 of 66 \(fixed: \[accordion\.md\]/)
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
