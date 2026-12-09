import * as examples from '../../../../../registry/examples/file-tree.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'file-tree',
  keywords: ['files', 'folders', 'tree', 'explorer', 'changes', 'diff', 'treeview', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/file-tree installs it in your components directory.
import { FileTree, FileTreeItems, folderPaths } from '#remixcn/components/file-tree.tsx'

// Inside your client entry:
<FileTree
  aria-label="Changed files"
  defaultExpanded={folderPaths(files)}
  selectedPath={selected}
  onSelect={(path) => {
    selected = path
    void handle.update()
  }}
>
  <FileTreeItems nodes={files} />
</FileTree>`,
  usageNotes: () => (
    <P>
      The files an agent touched, as folders that open and files you can select. <Code>FileTreeItems</Code> renders them
      from data, or write <Code>FileTreeFolder</Code> and <Code>FileTreeFile</Code> yourself. Name the tree with{' '}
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
        Rows are native buttons. The selected file says so with <Code>aria-current="true"</Code>, a fill, a heavier
        weight, and an outline forced colors draw.
      </li>
      <li>
        <Code>FileTreeActions</Code> sit beside a file's row, not inside its button, and keep their own tab stops.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the folders in their first state, and the rows are native buttons that do nothing until your
      entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The tree keeps open folders and the selection by path, so when the agent adds, moves or reorders entries, the
        same folders stay open and a focused row keeps focus.
      </li>
      <li>
        Pass <Code>expanded</Code> with <Code>onExpandedChange</Code>, or <Code>selectedPath</Code> with{' '}
        <Code>onSelect</Code>, to keep the state yourself. <Code>selectedPath={'{null}'}</Code> selects no file.
      </li>
    </List>
  ),
  replaces: [['lucide-react', 'RemixCN’s chevron and icons drawn for it, which mirror in right-to-left text.']],
  related: ['collapsible', 'subagent', 'code-block'],
})
