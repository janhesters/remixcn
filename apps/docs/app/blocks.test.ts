import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { allBlocks, blockCategories, siteBlocks } from './blocks.ts'
import { componentPages } from './content/components.tsx'

const root = new URL('../../../', import.meta.url)
const catalog = JSON.parse(readFileSync(new URL('registry/catalog.json', root), 'utf8'))

const block = (name: string, category: string, files: string[]) => ({
  name,
  title: name,
  category,
  source: `https://example.com/${name}`,
  docs: `https://example.com/docs#${name}`,
  files,
})
const item = (name: string, files: string[]) => ({
  name,
  type: 'registry:block',
  description: `The ${name} block.`,
  registryDependencies: ['@remixcn/sidebar'],
  files: files.map((path) => ({ path, type: 'registry:component', target: `@components/${path.slice(9)}` })),
})

describe('siteBlocks', () => {
  let files = ['registry/blocks/a-01/page.tsx', 'registry/blocks/a-01/nav.tsx']
  let categories = siteBlocks(
    {
      categories: [
        { name: 'a', title: 'A', description: 'Layouts A.' },
        { name: 'b', title: 'B', description: 'Layouts B.' },
      ],
      items: [block('a-01', 'a', files), block('a-02', 'a', ['registry/blocks/a-02/page.tsx']), block('b-01', 'b', [])],
    },
    [item('a-01', files)],
    (path) => `source of ${path}`,
  )

  it('shows only the blocks registry.json ships, and a category once one of its blocks ships', () => {
    assert.deepEqual(
      categories.map((category) => [category.path, category.blocks.map((entry) => entry.name)]),
      [['blocks/a/', ['a-01']]],
    )
  })

  it("gives each block its page first, each file's source and place in an app, its add command and its preview", () => {
    let [first] = categories[0]!.blocks
    assert.deepEqual(first!.files, [
      {
        path: 'registry/blocks/a-01/page.tsx',
        installsTo: 'app/ui/public/components/blocks/a-01/page.tsx',
        code: 'source of registry/blocks/a-01/page.tsx',
      },
      {
        path: 'registry/blocks/a-01/nav.tsx',
        installsTo: 'app/ui/public/components/blocks/a-01/nav.tsx',
        code: 'source of registry/blocks/a-01/nav.tsx',
      },
    ])
    assert.equal(first!.command, 'npx shadcn@latest add @remixcn/a-01')
    assert.equal(first!.description, 'The a-01 block.')
    assert.deepEqual(first!.dependencies, ['sidebar'])
    assert.equal(first!.previewPath, 'blocks/view/a-01/')
    assert.equal(first!.preview, '/blocks/view/a-01/')
  })
})

describe("the site's blocks", () => {
  it('show every block of the catalog in its category, in the catalog order', () => {
    assert.deepEqual(
      allBlocks.map((entry) => [entry.category, entry.name]),
      catalog.blocks.items.map((entry: { category: string; name: string }) => [entry.category, entry.name]),
    )
    assert.deepEqual(
      blockCategories.map((category) => [category.name, category.blocks.length]),
      [
        ['sidebar', 16],
        ['login', 5],
        ['signup', 5],
        ['dashboard', 1],
      ],
    )
  })

  it("cover every public block of shadcn's pinned Base index, apart from its showcase previews", () => {
    // The names in apps/v4/registry/bases/base/blocks/_registry.ts at the pinned commit (catalog.blocks.index), in
    // its order. preview, preview-02 and preview-03 serve shadcn's own showcase and tooling, outside its categories.
    let numbered = (category: string, count: number) =>
      Array.from({ length: count }, (_, index) => `${category}-${String(index + 1).padStart(2, '0')}`)
    let pinned = [...numbered('login', 5), ...numbered('signup', 5), 'dashboard-01', ...numbered('sidebar', 16)]
    assert.match(
      catalog.blocks.index,
      /\/96da9cc7f1aa10580a3741664e2a77c721206c00\/apps\/v4\/registry\/bases\/base\/blocks\/_registry\.ts$/,
    )
    assert.deepEqual(allBlocks.map((entry) => entry.name).sort(), pinned.sort())
  })

  it('stay out of the components index', () => {
    let blockNames = new Set(allBlocks.map((entry) => entry.name))
    assert.deepEqual(
      componentPages.filter((page) => page.reference && blockNames.has(page.reference.name)),
      [],
    )
    assert.ok(componentPages.every((page) => page.path.startsWith('docs/components/')))
  })
})
