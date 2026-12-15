import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import { FileTreeExample, FileTreeItems, fileTree, folderPaths, toggleExpanded } from './file-tree.tsx'
import type { FileTreeContextProps, FileTreeNode } from './file-tree.tsx'

const nodes: FileTreeNode[] = [
  {
    type: 'folder',
    name: 'app',
    path: 'app',
    children: [
      { type: 'folder', name: 'routes', path: 'app/routes', children: [] },
      { type: 'file', name: 'page.tsx', path: 'app/page.tsx' },
    ],
  },
  { type: 'file', name: 'README.md', path: 'README.md' },
]

function tree(props: Omit<FileTreeContextProps, 'children'>, items: FileTreeNode[] = nodes) {
  return renderToString(
    <fileTree.Context id="files" {...props}>
      <ul aria-label="Changed files" mix={fileTree.root()}>
        <FileTreeItems nodes={items} />
      </ul>
    </fileTree.Context>,
  )
}

/** Each item's path, `aria-expanded` and `aria-selected`, in document order. */
function items(html: string) {
  return tags(html)
    .filter((tag) => tag.attributes.get('role') === 'treeitem')
    .map((tag) =>
      [
        tag.attributes.get('data-path'),
        tag.attributes.get('aria-expanded') ?? '-',
        tag.attributes.get('aria-selected') ?? '-',
      ].join(' '),
    )
}

/** The attributes of the tag with this id. */
function byId(html: string, id: string) {
  let found = tags(html).find((tag) => tag.attributes.get('id') === id)
  if (!found) throw new Error(`No #${id} in ${html}`)
  return found.attributes
}

/** The paths of the folders whose groups the server hides. */
function hiddenGroups(html: string) {
  return tags(html, 'ul')
    .filter((tag) => tag.attributes.get('role') === 'group' && tag.attributes.has('hidden'))
    .map((tag) => tag.attributes.get('data-path'))
}

describe('File Tree helpers', () => {
  it('lists every folder path, nested ones too', () => {
    assert.deepEqual(folderPaths(nodes), ['app', 'app/routes'])
  })

  it('adds or removes one folder from the open paths', () => {
    assert.deepEqual(toggleExpanded(['app'], 'lib', true), ['app', 'lib'])
    assert.deepEqual(toggleExpanded(['app', 'lib'], 'app', false), ['lib'])
    assert.deepEqual(toggleExpanded(['app'], 'app', true), ['app'])
  })
})

describe('File Tree on the server', () => {
  it('renders a tree of treeitems, open folders by path, groups in the page and the selected file', async () => {
    let html = await tree({ defaultExpanded: ['app'], defaultSelected: 'app/page.tsx' })

    let root = attributes(html, 'slot:file-tree')
    assert.equal(root.get('role'), 'tree')
    assert.equal(root.get('aria-label'), 'Changed files')
    assert.deepEqual(items(html), ['app true -', 'app/routes false -', 'app/page.tsx - true', 'README.md - false'])
    assert.deepEqual(
      tags(html, 'ul').map((tag) => tag.attributes.get('role')),
      ['tree', 'group', 'group'],
    )
    assert.deepEqual(hiddenGroups(html), ['app/routes'])
  })

  it("gives each item and folder group an id from the Context's id and the path", async () => {
    let html = await tree({})
    assert.equal(attributes(html, 'slot:file-tree-folder').get('id'), 'files-app')
    assert.equal(byId(html, 'files-app-group').get('role'), 'group')
    // A path with spaces still makes one id, with no whitespace in it.
    let odd = await tree({}, [{ type: 'file', name: 'a b.ts', path: 'src/a b.ts' }])
    assert.equal(attributes(odd, 'slot:file-tree-file').get('id'), 'files-src%2Fa%20b.ts')
  })

  it('keeps every closed folder hidden in the page, and follows the open folders and selection its owner passes', async () => {
    let html = await tree({ expanded: [], selected: 'README.md', defaultSelected: 'app/page.tsx' })
    assert.deepEqual(items(html), ['app false -', 'app/routes false -', 'app/page.tsx - false', 'README.md - true'])
    assert.deepEqual(hiddenGroups(html), ['app', 'app/routes'])
  })

  it('selects no file when its owner passes null, not the default path', async () => {
    let html = await tree({ defaultExpanded: ['app'], selected: null, defaultSelected: 'app/page.tsx' })
    assert.deepEqual(items(html), ['app true -', 'app/routes false -', 'app/page.tsx - false', 'README.md - false'])
  })

  it('renders names as text, hides the chevron, and puts actions after the row', async () => {
    let html = await renderToString(
      <fileTree.Context>
        <ul mix={fileTree.root()}>
          <FileTreeItems nodes={[{ type: 'folder', name: '<b>bold</b>', path: '<b>', children: [] }]} />
          <li mix={fileTree.file({ path: 'a.ts' })}>
            <span mix={fileTree.row()}>a.ts</span>
            <span mix={fileTree.actions()}>
              <button type="button">Diff</button>
            </span>
          </li>
        </ul>
      </fileTree.Context>,
    )
    assert.equal(tags(html, 'b').length, 0)
    assert.ok(text(html).includes('<b>bold</b>'))
    assert.equal(attributes(html, 'slot:file-tree-chevron').get('aria-hidden'), 'true')
    let order = tags(html)
      .map((tag) => tag.attributes.get('data-slot') ?? tag.name)
      .filter((slot) => ['file-tree-file', 'file-tree-row', 'file-tree-actions', 'button'].includes(slot))
    assert.deepEqual(order, ['file-tree-row', 'file-tree-file', 'file-tree-row', 'file-tree-actions', 'button'])
  })

  it('refuses a role outside a fileTree.Context', async () => {
    let errors = await reported(() => renderToString(<li mix={fileTree.file({ path: 'a' })}>a</li>))
    assert.match(errors, /fileTree\.file\(\) must be inside a fileTree\.Context/)

    errors = await reported(() => renderToString(<ul mix={fileTree.group({ path: 'a' })} />))
    assert.match(errors, /fileTree\.group\(\) must be inside a fileTree\.Context/)
  })

  it('renders the example with every folder open and its file selected before any script runs', async () => {
    let html = await renderToString(<FileTreeExample />)
    assert.deepEqual(items(html), [
      'app true -',
      'app/layout.tsx - false',
      'app/page.tsx - false',
      'components true -',
      'components/ui true -',
      'components/ui/button.tsx - true',
      'components/login-form.tsx - false',
    ])
  })
})

// The server renders the element without a mixin that throws, and reports the error.
async function reported(render: () => Promise<string>) {
  let original = console.error
  let errors: string[] = []
  console.error = (error: unknown) => errors.push(String(error))
  try {
    await render()
  } finally {
    console.error = original
  }
  return errors.join('\n')
}
