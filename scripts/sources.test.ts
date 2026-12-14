import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  assembleSources,
  begin,
  end,
  entryBegin,
  entryEnd,
  readSources,
  readSourcesInput,
  rebaseLinks,
  sourceRows,
  tableHeader,
} from './sources.ts'
import type { SourceEntry } from './sources.ts'

const root = [
  '# Sources',
  '',
  '## Adapted files',
  '',
  ...tableHeader,
  '| `registry/ui/card.tsx` | Upstream card | Changed card |',
  '',
  '## Entries',
  '',
  entryBegin,
  '',
  'The rows are in sources/entries/.',
  '',
  entryEnd,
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

const entries: SourceEntry[] = ['card', 'alert', 'empty', 'table', 'skeleton', 'bubble', 'marker'].map((name) => ({
  name,
  title: name[0]!.toUpperCase() + name.slice(1),
  target: `registry/ui/${name}.tsx`,
  exampleTarget: `registry/examples/${name}-example.tsx`,
}))

const entryRow = (name: string) => `| \`registry/ui/${name}.tsx\` | Upstream ${name} | Changed ${name} |`
const entryExampleRow = (name: string) =>
  `| \`registry/examples/${name}-example.tsx\` | Upstream ${name} examples | Changed ${name} examples |`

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
        '## Adapted files',
        '',
        ...tableHeader,
        '| `registry/ui/card.tsx` | Upstream card | Changed card |',
        '',
        '## Entries',
        '',
        entryBegin,
        '',
        ...tableHeader,
        '',
        entryEnd,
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

  it('needs one pair of each kind of markers', () => {
    for (let [from, to] of [
      [begin, end],
      [entryBegin, entryEnd],
    ] as const) {
      for (let broken of [root.replace(from, ''), root.replace(to, ''), `${root}${from}\n`]) {
        let { problems } = assembleSources({ root: broken, blocks: [], fragments: {} })
        assert.deepEqual(problems, [`SOURCES.md needs one ${from} and one ${to} after it`])
      }
    }
  })

  it("puts each entry's rows between its markers in the catalog's order, whichever file changed", () => {
    let entryFragments = {
      'table.md': fragment(entryRow('table'), entryExampleRow('table')),
      'alert.md': fragment(entryRow('alert')),
    }
    let assemble = (fragments: Record<string, string>) =>
      assembleSources({ root, blocks: [], fragments: {}, entries, entryFragments: fragments })
    let { text, problems } = assemble(entryFragments)

    assert.deepEqual(problems, [])
    assert.ok(
      text.includes(
        [
          entryBegin,
          '',
          ...tableHeader,
          entryRow('alert'),
          entryRow('table'),
          entryExampleRow('table'),
          '',
          entryEnd,
        ].join('\n'),
      ),
    )

    let edited = {
      ...entryFragments,
      'alert.md': fragment(entryRow('alert').replace('Changed alert', 'Changed alert again')),
      'table.md': fragment(entryRow('table').replace('Changed table', 'Changed table again'), entryExampleRow('table')),
    }
    let reordered = Object.fromEntries(Object.entries(edited).reverse())
    assert.equal(assemble(edited).text, assemble(reordered).text)
    assert.deepEqual(
      assemble(edited)
        .text.split('\n')
        .filter((line) => line.includes('again')),
      [
        entryRow('alert').replace('Changed alert', 'Changed alert again'),
        entryRow('table').replace('Changed table', 'Changed table again'),
      ],
    )
  })

  it("names an entry's file that credits no entry, isn't its rows, or credits a path another place credits too", () => {
    let { problems } = assembleSources({
      root,
      blocks: [],
      fragments: {},
      entries,
      entryFragments: {
        'alert.md': fragment(entryRow('alert'), '| `registry/ui/card.tsx` | Upstream card | Changed card |'),
        'table.md': `${entryRow('table')}\n`,
        'empty.md': fragment(entryExampleRow('empty')),
        'skeleton.md': fragment(entryRow('skeleton'), '| `registry/examples/skeleton-example.tsx` |  | Changed |'),
        'bubble.md': fragment(entryRow('bubble'), entryExampleRow('marker')),
        'marker.md': fragment(entryRow('marker'), entryExampleRow('marker')),
        'carousel.md': fragment('| `registry/ui/carousel.tsx` | Upstream carousel | Changed carousel |'),
      },
    })

    assert.deepEqual(problems, [
      'sources/entries/carousel.md credits no entry of registry/catalog.json',
      'sources/entries/empty.md must credit `registry/ui/empty.tsx` in its first row',
      'sources/entries/table.md must hold the Adapted files table header and then one row per credited path, nothing else',
      'sources/entries/skeleton.md row 2 must fill its three cells: the RemixCN file, its upstream and what changed',
      'sources/entries/alert.md credits `registry/ui/card.tsx`, which SOURCES.md credits too: keep one credit for it',
      'sources/entries/bubble.md credits `registry/examples/marker-example.tsx`, which sources/entries/marker.md credits too: keep one credit for it',
      'sources/entries/marker.md credits `registry/examples/marker-example.tsx`, which sources/entries/bubble.md credits too: keep one credit for it',
    ])
  })

  it('names an entry whose file credits an example a shared row of SOURCES.md still lists', () => {
    let shared = root.replace(
      '| `registry/ui/card.tsx` | Upstream card | Changed card |',
      '| `registry/examples/<name>-example.tsx` for Card and Empty | Upstream examples | Changed examples |',
    )
    let { problems } = assembleSources({
      root: shared,
      blocks: [],
      fragments: {},
      entries,
      entryFragments: { 'empty.md': fragment(entryRow('empty'), entryExampleRow('empty')) },
    })

    assert.deepEqual(problems, [
      'sources/entries/empty.md credits `registry/examples/empty-example.tsx`, which SOURCES.md credits too: keep one credit for it',
    ])
  })

  it("names an entry's file whose row doesn't start with a whole path in backticks", () => {
    let { problems } = assembleSources({
      root,
      blocks: [],
      fragments: {},
      entries,
      entryFragments: {
        'alert.md': fragment(
          entryRow('alert'),
          '| `registry/examples/alert-example.tsx | Upstream alert examples | Changed alert examples |',
        ),
      },
    })

    assert.deepEqual(problems, [
      'sources/entries/alert.md row 2 must start its first cell with a path in backticks, such as `registry/ui/alert.tsx`',
    ])
  })

  it("names an entry's file whose target a padded row of SOURCES.md, or one without its closing pipe, credits too", () => {
    for (let padded of [
      '|  `registry/ui/alert.tsx` | Upstream alert | Changed alert |',
      '| `registry/ui/alert.tsx`   |   Upstream alert | Changed alert |',
      '| `registry/ui/alert.tsx` | Upstream alert | Changed alert',
    ]) {
      let { problems } = assembleSources({
        root: root.replace(
          '| `registry/ui/card.tsx` | Upstream card | Changed card |',
          `| \`registry/ui/card.tsx\` | Upstream card | Changed card |\n${padded}`,
        ),
        blocks: [],
        fragments: {},
        entries,
        entryFragments: { 'alert.md': fragment(entryRow('alert')) },
      })

      assert.deepEqual(problems, [
        'sources/entries/alert.md credits `registry/ui/alert.tsx`, which SOURCES.md credits too: keep one credit for it',
      ])
    }
  })

  it("reads each row's first path the way GitHub renders the table: padded or without its closing pipe", () => {
    let text = [
      ...tableHeader,
      '| `registry/ui/card.tsx` | Upstream | Changed |',
      '|   `registry/examples/aspect-ratio-example.tsx`   | Upstream | Changed',
      '| `registry/examples/<name>-example.tsx` for Attachment and Message | Upstream | Changed |',
      '| Not a path | Upstream | Changed |',
      'Text that `registry/ui/alert.tsx` names | outside a table',
    ].join('\n')

    assert.deepEqual(sourceRows(text), [
      '`registry/ui/card.tsx`',
      '`registry/examples/aspect-ratio-example.tsx`',
      '`registry/examples/<name>-example.tsx` for Attachment and Message',
    ])
  })

  it("credits every block of the workspace's catalog", () => {
    let input = readSourcesInput()
    let { text, problems } = readSources()

    assert.deepEqual(problems, [])
    assert.deepEqual(Object.keys(input.fragments), input.blocks.map((block) => `${block}.md`).sort())
    for (let block of input.blocks) assert.ok(text.includes(`| \`registry/blocks/${block}/\` |`), block)
  })

  it('keeps the credits of the entries that migrate next in their own files, each file and example credited once', () => {
    let input = readSourcesInput()
    let { text } = readSources()
    let migrating = ['alert', 'bubble', 'button-group', 'dropdown-menu', 'empty', 'marker', 'skeleton', 'table']

    assert.deepEqual(
      migrating.filter((name) => input.entryFragments?.[`${name}.md`] === undefined),
      [],
    )
    let credited = [...text.matchAll(/^\| (`[^|]*) \|/gm)].map((match) => match[1]!)
    for (let entry of input.entries ?? []) {
      if (!migrating.includes(entry.name)) continue
      for (let path of [entry.target, entry.exampleTarget!]) {
        let rows = credited.filter((row) => row.startsWith(`\`${path}\``))
        assert.ok(rows.length > 0, path)
        assert.ok(input.entryFragments![`${entry.name}.md`]!.includes(`| \`${path}\``), path)
      }
    }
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
