import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'

import {
  FileTree,
  FileTreeActions,
  FileTreeExample,
  FileTreeFile,
  FileTreeFolder,
  FileTreeItems,
  folderPaths,
  toggleExpanded,
} from './file-tree.tsx'
import type { FileTreeNode } from './file-tree.tsx'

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

function rows(html: string) {
  return tags(html)
    .filter((tag) => tag.attributes.get('data-slot') === 'file-tree-row')
    .map((tag) =>
      [
        tag.attributes.get('data-path'),
        tag.attributes.get('aria-expanded') ?? '-',
        tag.attributes.get('aria-current') ?? '-',
      ].join(' '),
    )
}

/** The paths of the folders whose panels the server hides. */
function hiddenPanels(html: string) {
  return tags(html, 'div')
    .filter((tag) => tag.attributes.has('hidden'))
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

describe('File Tree', () => {
  it('renders folders open by path, their entries in nested lists, and the selected file as current', async () => {
    let html = await renderToString(
      <FileTree aria-label="Changed files" defaultExpanded={['app']} defaultSelectedPath="app/page.tsx">
        <FileTreeItems nodes={nodes} />
      </FileTree>,
    )

    let tree = attributes(html, 'slot:file-tree')
    assert.equal(tree.get('role'), 'group')
    assert.equal(tree.get('aria-label'), 'Changed files')
    assert.deepEqual(rows(html), ['app true -', 'app/routes false -', 'app/page.tsx - true', 'README.md - -'])
    assert.equal(tags(html, 'ul').length, 3)
    assert.deepEqual(hiddenPanels(html), ['app/routes'])
    for (let button of tags(html, 'button')) assert.equal(button.attributes.get('type'), 'button')
  })

  it('keeps a closed folder hidden in the page, and follows the open folders and selection its owner passes', async () => {
    let html = await renderToString(
      <FileTree expanded={[]} selectedPath="README.md" defaultSelectedPath="app/page.tsx">
        <FileTreeItems nodes={nodes} />
      </FileTree>,
    )
    assert.deepEqual(rows(html), ['app false -', 'app/routes false -', 'app/page.tsx - -', 'README.md - true'])
    assert.deepEqual(hiddenPanels(html), ['app', 'app/routes'])
  })

  it('selects no file when its owner passes null, not the default path', async () => {
    let html = await renderToString(
      <FileTree defaultExpanded={['app']} selectedPath={null} defaultSelectedPath="app/page.tsx">
        <FileTreeItems nodes={nodes} />
      </FileTree>,
    )
    assert.deepEqual(rows(html), ['app true -', 'app/routes false -', 'app/page.tsx - -', 'README.md - -'])
  })

  it('renders names as text and puts actions beside the row, not in it', async () => {
    let html = await renderToString(
      <FileTree>
        <FileTreeFolder path="<b>" name="<b>bold</b>" />
        <FileTreeFile path="a.ts" name="a.ts">
          <FileTreeActions>
            <button type="button">Diff</button>
          </FileTreeActions>
        </FileTreeFile>
      </FileTree>,
    )
    assert.equal(tags(html, 'b').length, 0)
    assert.ok(text(html).includes('<b>bold</b>'))
    let order = tags(html)
      .filter((tag) => tag.name === 'button' || tag.attributes.get('data-slot') === 'file-tree-actions')
      .map((tag) => tag.attributes.get('data-slot') ?? tag.name)
    assert.deepEqual(order, ['file-tree-row', 'file-tree-row', 'file-tree-actions', 'button'])
  })

  it('refuses a folder or file outside a tree', async () => {
    await assert.rejects(renderToString(<FileTreeFile path="a" name="a" />), /FileTreeFile must be inside a FileTree/)
    await assert.rejects(
      renderToString(<FileTreeFolder path="a" name="a" />),
      /FileTreeFolder must be inside a FileTree/,
    )
  })

  it('renders the example with every folder open and its file selected before any script runs', async () => {
    let html = await renderToString(<FileTreeExample />)
    assert.deepEqual(rows(html), [
      'app true -',
      'app/layout.tsx - -',
      'app/page.tsx - -',
      'components true -',
      'components/ui true -',
      'components/ui/button.tsx - true',
      'components/login-form.tsx - -',
    ])
  })
})
