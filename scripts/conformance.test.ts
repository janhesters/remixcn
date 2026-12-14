import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  buildMatrix,
  generateReport,
  owners,
  readNarrative,
  renderMatrix,
  renderReport,
  reportFile,
  reportTargetProblem,
} from './conformance.ts'
import type { MatrixRow } from './conformance.ts'
import { readRegistryItems } from './registry-manifest.ts'

const workspace = fileURLToPath(new URL('..', import.meta.url))
const catalog = JSON.parse(readFileSync(join(workspace, 'registry/catalog.json'), 'utf8'))
const git = (...args: string[]) => execFileSync('git', args, { cwd: workspace, encoding: 'utf8' })

describe('the catalog conformance matrix', () => {
  it('links every base entry, recipe and AI Elements pattern to its owner, payload, exports, examples, page, notes and notices', () => {
    let { rows, problems } = buildMatrix()

    assert.deepEqual(problems, [])
    assert.deepEqual(
      rows.map((row) => row.name),
      [...catalog.entries, ...catalog.patterns].map((entry: { name: string }) => entry.name),
    )
    for (let row of rows) {
      assert.match(row.owner, /^#\d+$/, row.name)
      assert.ok(row.exports.length > 0 && row.examples.length > 0 && row.installs > 0, row.name)
    }
  })

  it('gives each base entry and recipe exactly one owning ticket', () => {
    let owned = Object.values(owners).flat().sort()
    assert.deepEqual(owned, catalog.entries.map((entry: { name: string }) => entry.name).sort())
  })
})

describe('the catalog conformance report', () => {
  it('writes the same complete report every time --write runs, outside the tracked files, with every relative link resolving', () => {
    let out = mkdtempSync(join(tmpdir(), 'remixcn-conformance-'))
    try {
      let status = git('status', '--porcelain', '--untracked-files=all')
      execFileSync(
        process.execPath,
        ['--import', 'remix/node-tsx', 'scripts/conformance.ts', '--write', '--out', out],
        { cwd: workspace, stdio: 'pipe' },
      )
      let written = readFileSync(join(out, reportFile), 'utf8')
      assert.equal(git('status', '--porcelain', '--untracked-files=all'), status)

      let { text, rows } = generateReport(relative(out, join(workspace, 'docs')))
      assert.equal(written, text)

      let narrative = readNarrative()
      assert.ok(written.startsWith(narrative.slice(0, narrative.indexOf('<!-- conformance-matrix:begin -->'))))
      assert.ok(!written.includes('This file tracks no matrix.'))
      let tableRows = written.split('\n').filter((line) => /^\| .* \(`[^`]+`\) \|/.test(line))
      assert.deepEqual(
        tableRows.map((line) => line.match(/\(`([^`]+)`\)/)![1]),
        rows.map((row) => row.name),
      )
      for (let [index, row] of rows.entries()) {
        for (let name of [...row.exports, ...row.examples]) assert.ok(tableRows[index]!.includes(`\`${name}\``), name)
      }

      let links = [...written.matchAll(/\]\(([^()\s]+)\)/g)]
        .map((match) => match[1]!)
        .filter((target) => !/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(target))
      assert.ok(links.length >= rows.length)
      for (let target of links) assert.ok(existsSync(resolve(out, target)), target)
    } finally {
      rmSync(out, { recursive: true, force: true })
    }
  })

  it('never writes the report over the tracked narrative or anywhere else git would see, also through a link', () => {
    let narrativeFile = join(workspace, 'docs/conformance.md')
    let narrative = readFileSync(narrativeFile)
    let outside = mkdtempSync(join(tmpdir(), 'remixcn-conformance-'))
    try {
      let linked = join(outside, 'docs')
      symlinkSync(join(workspace, 'docs'), linked)

      assert.match(reportTargetProblem(narrativeFile) ?? '', /^docs\/conformance\.md is the tracked narrative/)
      assert.match(
        reportTargetProblem(join(linked, reportFile)) ?? '',
        /^docs\/conformance\.md is the tracked narrative/,
      )
      assert.match(reportTargetProblem(join(workspace, 'registry/ui', reportFile)) ?? '', /^git doesn't ignore/)
      assert.equal(reportTargetProblem(join(workspace, 'dist/conformance', reportFile)), undefined)
      assert.equal(reportTargetProblem(join(outside, 'report', reportFile)), undefined)

      let status = git('status', '--porcelain', '--untracked-files=all')
      let run = spawnSync(
        process.execPath,
        ['--import', 'remix/node-tsx', 'scripts/conformance.ts', '--write', '--out', 'docs'],
        {
          cwd: workspace,
          encoding: 'utf8',
        },
      )
      assert.equal(run.status, 1)
      assert.match(run.stderr, /docs\/conformance\.md is the tracked narrative/)
      assert.deepEqual(readFileSync(narrativeFile), narrative)
      assert.equal(git('status', '--porcelain', '--untracked-files=all'), status)
    } finally {
      rmSync(outside, { recursive: true, force: true })
    }
  })

  it('shows separate edits of two entries together, and leaves every other row as it was', () => {
    let { rows } = buildMatrix()
    let edit = (name: string, change: (row: MatrixRow) => MatrixRow) =>
      rows.map((row) => (row.name === name ? change(row) : row))
    let lines = (report: string) => report.split('\n')
    let before = lines(renderReport(readNarrative(), rows, '.'))

    let buttonEdited = edit('button', (row) => ({ ...row, exports: [...row.exports, 'buttonMigrated'] }))
    let bothEdited = buttonEdited.map((row) =>
      row.name === 'dialog' ? { ...row, examples: [...row.examples, 'DialogMigrated'] } : row,
    )
    let after = lines(renderReport(readNarrative(), bothEdited, '.'))

    let changed = after.filter((line, index) => line !== before[index])
    assert.equal(after.length, before.length)
    assert.equal(changed.length, 2)
    assert.ok(changed[0]!.startsWith('| Button (`button`)') && changed[0]!.includes('`buttonMigrated`'))
    assert.ok(changed[1]!.startsWith('| Dialog (`dialog`)') && changed[1]!.includes('`DialogMigrated`'))
    assert.ok(renderMatrix(bothEdited).includes('`buttonMigrated`'))
  })

  it('names each invalid entry and generates no report for it', () => {
    let items = readRegistryItems(workspace)
      .filter((item) => item.name !== 'dialog')
      .map((item) => (item.name === 'button' ? { ...item, type: 'registry:lib' } : item))

    let { text, problems } = generateReport('.', { items })

    assert.equal(text, undefined)
    assert.deepEqual(problems, [
      'button: its payload is registry:lib, not registry:ui',
      'dialog: the registry ships no payload for it',
    ])
  })
})
