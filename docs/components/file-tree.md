# File Tree

The files an agent changed, as folders that open. File Tree is an AI Elements pattern: each folder is a Collapsible and each file a native button that calls your `onSelect` with its path.

- Source: `registry/examples/file-tree.tsx`, a recipe. Needs `registry/ui/collapsible.tsx`, and `registry/lib/composite.ts`, `icons.tsx` and `styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/file-tree`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [File Tree docs](https://ui.shadcn.com/docs/ai-elements/base/file-tree), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/file-tree.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/file-tree-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/file-tree installs it in your components directory.
import { FileTree, FileTreeItems, folderPaths } from './file-tree.tsx'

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
</FileTree>
```

Or write the folders and files yourself:

```tsx
<FileTree aria-label="Changed files" defaultExpanded={['src']}>
  <FileTreeFolder path="src" name="src">
    <FileTreeFile path="src/index.ts" name="index.ts">
      <FileTreeActions>{/* a Button that opens the diff */}</FileTreeActions>
    </FileTreeFile>
  </FileTreeFolder>
</FileTree>
```

## Parts

| Export | What it is | Props |
| --- | --- | --- |
| `FileTree` | The tree, one tab stop. Give it a name with `aria-label` | `expanded`, `defaultExpanded`, `onExpandedChange(paths)`, `selectedPath`, `defaultSelectedPath`, `onSelect(path)`, and `div` props |
| `FileTreeFolder` | A folder: a row that opens its entries | `path`, `name`, `icon` |
| `FileTreeFile` | A file: a native button, `aria-current="true"` while selected | `path`, `name`, `icon`, and children beside the row |
| `FileTreeActions` | Controls beside a file's row | `span` props |
| `FileTreeItems` | Folders and files from data, keyed by path | `nodes` |
| `FileTreeNode` | A file `{ type, name, path }` or a folder with `children` | |
| `folderPaths`, `toggleExpanded` | Every folder's path, and the open paths after one change | |
| `FileTreeExample` | A change's files with every folder open and one selected. A client entry | `files`, `selected` |

## Behavior

- **Keyboard.** The tree is one tab stop, on the selected file or the last row you used. Up and Down move between the rows you can see, Home and End jump to the first and last, and typing a name moves to it, through `rovingFocus()` from `composite.ts`. Right opens a closed folder, or moves into an open one; Left closes an open folder, or moves to the folder a row is in. In right-to-left text, Left and Right swap. Enter and Space open a folder or select a file, as native buttons do.
- **Stable paths.** The tree keeps which folders are open and which file is selected by path, and each part reads its path from its props when it renders. When the agent adds, moves or reorders entries, the same folders stay open, and a focused row keeps focus.
- **Controlled or not.** Pass `expanded` with `onExpandedChange`, or `selectedPath` with `onSelect`, to keep the state yourself; otherwise the tree keeps it from `defaultExpanded` and `defaultSelectedPath`. `onSelect` and `onExpandedChange` are called either way.
- **No selection.** A tree whose owner keeps the selection shows no selected file for `selectedPath={null}`, such as after the selected file was removed. Leaving `selectedPath` out, or passing `undefined`, hands the selection back to the tree, which then shows `defaultSelectedPath` or the file it last selected itself. When the focused row is removed, focus moves to the tree's first row.
- **Selection.** The selected file says so with `aria-current="true"`, a fill and a heavier weight, and an outline that forced colors draws.
- **Actions.** `FileTreeActions` sit beside the row, not inside its button, and keep their own tab stops.
- **Without JavaScript.** The server renders the folders in their first state, and the rows are native buttons that do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Collapsible defaultOpen` with a ghost Button trigger | `FileTreeFolder` on Collapsible | The tree keeps its open state by path |
| A ghost Button that calls `onSelect(path)`, `aria-current` | `FileTreeFile` | The row's own styles, which line files up under folder icons |
| AI SDK Elements' `FileTree` state: `expanded`, `defaultExpanded`, `onExpandedChange`, `selectedPath`, `onSelect` | `FileTree` | Arrays of paths instead of a `Set` |
| AI SDK Elements' `FileTreeActions` | `FileTreeActions` | |
| AI SDK Elements' `FileTreeIcon`, `FileTreeName` | The `icon` and `name` props | |
| Tab between every row | One tab stop with arrow keys, Home, End and typeahead | New: `rovingFocus()` |
| The demo's recursive `FileTreeNode` | `FileTreeItems` and `folderPaths` | |
| lucide's `ChevronRightIcon`, `FolderIcon`, `FileIcon` | RemixCN's chevron and icons drawn for it | The chevron mirrors in right-to-left text |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `test/references.test.e2e.ts`: the tree is one tab stop on the selected file; Up, Down, Home, End and typeahead move between visible rows; Right and Left open, enter, close and leave folders, swapped in right-to-left text; Enter, Space and the pointer select a file and call back with its path; open folders and the focused row follow their paths while entries change; a controlled tree follows its owner, and shows no selection once its owner passes `null` after removing the selected file, while focus stays in the tree; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
