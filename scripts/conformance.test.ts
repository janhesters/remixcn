import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { buildMatrix, owners, renderMatrix, reportPath, withMatrix } from './conformance.ts'

const catalog = JSON.parse(readFileSync(new URL('../registry/catalog.json', import.meta.url), 'utf8'))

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

  it(`keeps the matrix in ${reportPath} current`, () => {
    let report = readFileSync(new URL(`../${reportPath}`, import.meta.url), 'utf8')

    assert.equal(report, withMatrix(report, renderMatrix(buildMatrix().rows)), 'Run bun run conformance --write')
  })
})
