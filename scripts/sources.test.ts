import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { assembleSources, begin, end, readSources, readSourcesInput, rebaseLinks, tableHeader } from './sources.ts'

const root = [
  '# Sources',
  '',
  '## Blocks',
  '',
  begin,
  '',
  'The rows are in sources/blocks/.',
  '',
  end,
  '',
  '## Credit text',
  '',
].join('\n')

function fragment(...rows: string[]) {
  return [...tableHeader, ...rows, ''].join('\n')
}

const rowOf = (block: string) => `| \`registry/blocks/${block}/\` | Upstream ${block} | Changed ${block} |`

describe('the assembled SOURCES.md', () => {
  it("puts each block's rows between the markers in the catalog's order, and keeps the rest", () => {
    let { text, problems } = assembleSources({
      root,
      blocks: ['sidebar-02', 'login-01'],
      fragments: {
        'login-01.md': fragment(rowOf('login-01')),
        'sidebar-02.md': fragment(rowOf('sidebar-02'), '| `test/fixtures/blocks/sidebar-02.ts` | Its demo | Nothing |'),
      },
    })

    assert.deepEqual(problems, [])
    assert.equal(
      text,
      [
        '# Sources',
        '',
        '## Blocks',
        '',
        begin,
        '',
        ...tableHeader,
        rowOf('sidebar-02'),
        '| `test/fixtures/blocks/sidebar-02.ts` | Its demo | Nothing |',
        rowOf('login-01'),
        '',
        end,
        '',
        '## Credit text',
        '',
      ].join('\n'),
    )
  })

  it('names a block without its file, a file without its block, and a file that credits something else', () => {
    let { problems } = assembleSources({
      root,
      blocks: ['sidebar-01', 'sidebar-02', 'sidebar-03', 'sidebar-04'],
      fragments: {
        'sidebar-02.md': fragment(rowOf('sidebar-03')),
        'sidebar-03.md': `${rowOf('sidebar-03')}\n`,
        'sidebar-04.md': fragment(rowOf('sidebar-04')).replaceAll('\n', '\r\n'),
        'sidebar-99.md': fragment(rowOf('sidebar-99')),
        'notes.txt': 'A stray file.\n',
      },
    })

    assert.deepEqual(problems, [
      'sources/blocks/notes.txt credits no block of registry/catalog.json',
      'sources/blocks/sidebar-99.md credits no block of registry/catalog.json',
      'sources/blocks/sidebar-01.md is missing: every block needs its credit row there',
      'sources/blocks/sidebar-02.md must credit `registry/blocks/sidebar-02/` in its first row',
      'sources/blocks/sidebar-03.md must hold the Adapted files table header and then one row per credited path, nothing else',
      'sources/blocks/sidebar-04.md must use LF line ends and end with one',
    ])
  })

  it('refuses a row that lists a path but leaves its upstream credit or its change blank', () => {
    let { problems } = assembleSources({
      root,
      blocks: ['sidebar-03', 'login-01'],
      fragments: {
        'sidebar-03.md': fragment('| `registry/blocks/sidebar-03/` |  | Changed sidebar-03 |'),
        'login-01.md': fragment(rowOf('login-01'), '| `test/fixtures/blocks/login-01.ts` | Its demo | |'),
      },
    })

    assert.deepEqual(problems, [
      'sources/blocks/sidebar-03.md row 1 must fill its three cells: the RemixCN file, its upstream and what changed',
      'sources/blocks/login-01.md row 2 must fill its three cells: the RemixCN file, its upstream and what changed',
    ])
  })

  it('needs one pair of markers', () => {
    for (let broken of [root.replace(begin, ''), root.replace(end, ''), `${root}${begin}\n`]) {
      let { problems } = assembleSources({ root: broken, blocks: [], fragments: {} })
      assert.deepEqual(problems, [`SOURCES.md needs one ${begin} and one ${end} after it`])
    }
  })

  it("credits every block of the workspace's catalog", () => {
    let input = readSourcesInput()
    let { text, problems } = readSources()

    assert.deepEqual(problems, [])
    assert.deepEqual(Object.keys(input.fragments), input.blocks.map((block) => `${block}.md`).sort())
    for (let block of input.blocks) assert.ok(text.includes(`| \`registry/blocks/${block}/\` |`), block)
  })

  it('reads relative links from the folder the text moves to, and keeps URLs and fragments', () => {
    let text = [
      'Rows in [`sources/blocks/`](sources/blocks/), such as [one](sources/blocks/sidebar-07.md).',
      'Upstream at [a page](https://example.com/a/(app)/b), [a heading](#blocks) and [the root](/docs/).',
    ].join('\n')

    assert.equal(
      rebaseLinks(text, '../..'),
      [
        'Rows in [`sources/blocks/`](../../sources/blocks/), such as [one](../../sources/blocks/sidebar-07.md).',
        'Upstream at [a page](https://example.com/a/(app)/b), [a heading](#blocks) and [the root](/docs/).',
      ].join('\n'),
    )
    assert.equal(rebaseLinks(text, ''), text)
  })

  it('writes the same bytes every time build:sources runs, with every relative link resolving from its folder', () => {
    let out = mkdtempSync(join(tmpdir(), 'remixcn-sources-'))
    try {
      let script = fileURLToPath(new URL('./sources.ts', import.meta.url))
      let build = () => {
        execFileSync(process.execPath, [script, '--out', out], { stdio: 'pipe' })
        return readFileSync(join(out, 'SOURCES.md'), 'utf8')
      }
      let first = build()
      assert.equal(build(), first)
      let workspace = fileURLToPath(new URL('..', import.meta.url))
      assert.equal(first, rebaseLinks(readSources().text, relative(out, workspace)))

      let links = [...first.matchAll(/\]\(([^()\s]+)\)/g)]
        .map((match) => match[1]!)
        .filter((target) => !/^(?:[a-z][a-z\d+.-]*:|#|\/)/i.test(target))
      assert.ok(links.length > 0)
      for (let target of links) assert.ok(existsSync(resolve(out, target)), target)
    } finally {
      rmSync(out, { recursive: true, force: true })
    }
  })
})
