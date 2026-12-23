import * as examples from '../../../../../registry/examples/file-tree.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'file-tree',
  keywords: ['files', 'folders', 'tree', 'explorer', 'changes', 'diff', 'treeview', 'treeitem', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/file-tree installs it in your components directory.
import { FileTreeItems, fileTree, folderPaths, onFileTreeSelect } from '#remixcn/components/file-tree.tsx'

// Inside your client entry:
<div mix={onFileTreeSelect((event) => open(event.path))}>
  <fileTree.Context id="changes" defaultExpanded={folderPaths(files)}>
    <ul aria-label="Changed files" mix={fileTree.root()}>
      <FileTreeItems nodes={files} />
    </ul>
  </fileTree.Context>
</div>`,
  usageNotes: () => (
    <P>
      You render the <Code>{'<ul>'}</Code> and give it <Code>fileTree.root()</Code>, and <Code>fileTree.Context</Code>{' '}
      holds the open folders and the selected file by path. <Code>FileTreeItems</Code> renders the folders and files
      from data, or write each <Code>{'<li>'}</Code> with <Code>fileTree.folder()</Code> or <Code>fileTree.file()</Code>
      , its <Code>fileTree.row()</Code> and a folder's <Code>fileTree.group()</Code>. Name the tree with{' '}
      <Code>aria-label</Code>.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['FileTreeExample'],
    titles: { FileTreeExample: 'Changed files' },
  },
  keyboard: [
    ['Tab', 'Enters the tree on the selected file or the last row you used. The tree is one tab stop.'],
    ['Arrow Up, Arrow Down', 'Move between the rows you can see.'],
    ['Home, End', 'Move to the first or last row.'],
    ['Arrow Right', 'Opens a closed folder, or moves into an open one. Swapped with Arrow Left in right-to-left text.'],
    ['Arrow Left', 'Closes an open folder, or moves to the folder a row is in.'],
    ['Enter, Space', 'Open or close a folder, or select a file.'],
    ['Letters', 'Move to the next row whose name starts with them.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The list is a <Code>tree</Code> of <Code>treeitem</Code>s, each named by its row, with{' '}
        <Code>aria-expanded</Code> on folders and <Code>aria-selected</Code> on files. The selected file also shows a
        fill, a heavier weight for readers who ask for more contrast, and an outline forced colors draw.
      </li>
      <li>
        <Code>fileTree.actions()</Code> is a <Code>group</Code> after a file's row, out of its name. Its controls keep
        their own tab stops and keys.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the folders in their first state, with closed folders' entries hidden in the page, and the rows
      do nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The tree keeps open folders and the selection by path, so when the agent adds, moves or reorders entries, the
        same folders stay open and a focused row keeps focus.
      </li>
      <li>
        Pass <Code>expanded</Code> or <Code>selected</Code> to keep the state yourself, and update it from{' '}
        <Code>onFileTreeExpandedChange()</Code> or <Code>onFileTreeSelect()</Code>. <Code>selected={'{null}'}</Code>{' '}
        selects no file.
      </li>
      <li>Opening the selected file again announces it again, so your app can open it once more.</li>
    </List>
  ),
  replaces: [
    ['lucide-react', 'Lucide’s chevron, folder and file as inline SVG. The chevron mirrors in right-to-left text.'],
  ],
  related: ['collapsible', 'subagent', 'code-block'],
})
