# File Tree

The files an agent changed, as folders that open. File Tree is an AI Elements pattern: you render the `<ul>` and `<li>` elements, and the `fileTree` roles make them a `tree` of `treeitem`s, with each folder's entries in a group that opens and closes as a Collapsible's panel does.

- Source: `registry/examples/file-tree.tsx`, a recipe. Needs `registry/lib/composite.ts`, `disclosure.ts`, `icons.tsx`, `state.ts` and `styles.ts`.
- Install it with `npx shadcn@latest add @remixcn/file-tree`. Run the examples with `bun run references-examples`.
- Upstream: shadcn/ui's [File Tree docs](https://ui.shadcn.com/docs/ai-elements/base/file-tree), their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/file-tree.mdx) and [demo](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base/file-tree-demo.tsx).

## Usage

```tsx
// npx shadcn@latest add @remixcn/file-tree installs it in your components directory.
import { FileTreeItems, fileTree, folderPaths, onFileTreeSelect } from './file-tree.tsx'

// Inside your client entry:
<div mix={onFileTreeSelect((event) => open(event.path))}>
  <fileTree.Context id="changes" defaultExpanded={folderPaths(files)}>
    <ul aria-label="Changed files" mix={fileTree.root()}>
      <FileTreeItems nodes={files} />
    </ul>
  </fileTree.Context>
</div>
```

Or write the folders and files yourself:

```tsx
<fileTree.Context id="changes" defaultExpanded={['src']}>
  <ul aria-label="Changed files" mix={fileTree.root()}>
    <li mix={fileTree.folder({ path: 'src' })}>
      <span mix={fileTree.row()}>
        <span mix={fileTree.chevron()}>
          <ChevronRightIcon />
        </span>
        <FolderIcon />
        src
      </span>
      <ul mix={fileTree.group({ path: 'src' })}>
        <li mix={fileTree.file({ path: 'src/index.ts' })}>
          <span mix={fileTree.row()}>
            <FileIcon />
            index.ts
          </span>
          <span mix={fileTree.actions()}>{/* a button that opens the diff */}</span>
        </li>
      </ul>
    </li>
  </ul>
</fileTree.Context>
```

## Parts

| Export | What it is | Takes |
| --- | --- | --- |
| `fileTree.Context` | Holds the open folders and the selected file by path. Renders nothing | `id`, `expanded`, `defaultExpanded`, `selected`, `defaultSelected` |
| `fileTree.root()` | Your `<ul>` as the `tree`: one tab stop, the keys, presses. Name it with `aria-label` | |
| `fileTree.folder()` | Your `<li>` as a folder's `treeitem`, with `aria-expanded` | `{ path }` |
| `fileTree.file()` | Your `<li>` as a file's `treeitem`, with `aria-selected` | `{ path }` |
| `fileTree.row()` | The item's row, its icons and name, which name the item | `{ path }` |
| `fileTree.group()` | Your `<ul>` in a folder, as its `group`, hidden while the folder is closed | `{ path }` |
| `fileTree.chevron()` | The element around a folder's chevron, which turns while it's open | |
| `fileTree.actions()` | The `group` after a file's row that holds its controls, out of the file's name | |
| `FileTreeExpandedChangeEvent`, `onFileTreeExpandedChange()` | Announced from a folder before it opens or closes: `expanded`, `path`, `open` | |
| `FileTreeSelectEvent`, `onFileTreeSelect()` | Announced from a file each time it's opened, also when it's selected already: `path` | |
| `FileTreeItems` | The `<li>` elements of plain data, keyed by path | `nodes` |
| `FolderIcon`, `FileIcon` | Lucide's folder and file | `label` |
| `FileTreeNode` | A file `{ type, name, path }` or a folder with `children` | |
| `folderPaths`, `toggleExpanded` | Every folder's path, and the open paths after one change | |
| `FileTreeExample` | A change's files with every folder open and one selected. A client entry | `files`, `selected` |

## Behavior

- **Keyboard.** The tree is one tab stop, on the selected file or the last item you used. Up and Down move between the items you can see, Home and End jump to the first and last, and typing a name moves to it, through `rovingFocus()` from `composite.ts`, which matches the name each item takes from its row. Right opens a closed folder, or moves into an open one; Left closes an open folder, or moves to the folder an item is in. In right-to-left text, Left and Right swap. Enter and Space open a folder or select a file. A control inside an item, such as an action, keeps its own keys.
- **Presses.** A press on an item, on its row or its own text, opens or closes the folder, or selects the file. A press on a control in the item, such as an action, or in a folder's group is the control's or the entry's own.
- **Stable paths.** The Context keeps which folders are open and which file is selected by path, and each role reads its path when it renders. When the agent adds, moves or reorders entries, the same folders stay open, and a focused item keeps focus.
- **Controlled or not.** Pass `expanded` or `selected` to keep the state yourself, and update it from the events; otherwise the Context keeps it from `defaultExpanded` and `defaultSelected`. Each event bubbles from the item and is cancelable, so `preventDefault()` keeps the state either way. Opening the selected file again announces it again, so the app can open it once more, and the selection stays.
- **No selection.** A tree whose owner keeps the selection shows no selected file for `selected={null}`, such as after the selected file was removed. Leaving `selected` out, or passing `undefined`, hands the selection back to the Context, which then shows `defaultSelected` or the file it last selected itself. When the focused item is removed, focus moves to the tree's first item.
- **Closing around focus.** When a folder closes while focus is in it, focus moves to the folder.
- **Selection.** The selected file says so with `aria-selected="true"` and a fill, with a heavier weight for readers who ask for more contrast, and an outline that forced colors draw.
- **Rows.** A row has the height, padding, radius and text of a small ghost Button, 28px for one line, and the rows touch, so every press reaches one. A long name wraps and grows its row.
- **Motion.** A folder opens and closes at once. Its chevron turns over `--duration-fast`, and at once with reduced motion.
- **Actions.** `fileTree.actions()` is a `group` after the row, so its controls stay out of the file's name, as AI SDK Elements' `FileTreeActions` does, and keep their own tab stops, keys and presses.
- **Focus ring.** An item with a row lets the row draw its focus ring, so the ring doesn't surround a folder's whole branch. An item without a row keeps the theme's ring.
- **Without JavaScript.** The server renders the folders in their first state, with each closed folder's group hidden in the page, and the rows do nothing until your entry runs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Collapsible defaultOpen` with a ghost Button trigger | `fileTree.folder()`, `row()` and `group()` | The group is `disclosurePanel()` from `disclosure.ts`, Collapsible's panel. The Context keeps the open state by path |
| A ghost Button that calls `onSelect(path)`, `aria-current` | `fileTree.file()` and `row()` | `aria-selected` on a `treeitem`. A file's icon starts under the chevrons of the folders beside it, as in the demo |
| AI SDK Elements' `FileTree` state: `expanded`, `defaultExpanded`, `onExpandedChange`, `selectedPath`, `onSelect` | `fileTree.Context` and its events | Arrays of paths instead of a `Set`; bubbling, cancelable events instead of callbacks |
| AI SDK Elements' `FileTreeActions` | `fileTree.actions()` | |
| AI SDK Elements' `FileTreeIcon`, `FileTreeName` | `FolderIcon`, `FileIcon` and the row's text | |
| Buttons in nested lists, Tab between every row | A `tree` with one tab stop, arrow keys, Home, End and typeahead | New: `rovingFocus()`, after WAI-ARIA's tree view |
| The demo's recursive `FileTreeNode` | `FileTreeItems` and `folderPaths` | |
| lucide's `ChevronRightIcon`, `FolderIcon`, `FileIcon` | The shared chevron, and Lucide's folder and file at the pinned version | The chevron mirrors in right-to-left text |

## Accessibility checks

Automated in Chromium, Firefox and WebKit, in `registry/examples/file-tree.test.browser.tsx` on plain elements and `test/references.test.e2e.ts` on the examples: the tree is one tab stop on the selected file; Up, Down, Home, End and typeahead by name move between visible items; Right and Left open, enter, close and leave folders, swapped in right-to-left text; a folder that closes around focus takes it; Enter, Space and a press on the row or a plain item select a file and announce its path, again for the selected file; an action keeps its keys and stays out of the file's name; open folders and the focused item follow their paths while entries change; a controlled tree follows its owner, and shows no selection once its owner passes `null` after removing the selected file, while focus stays in the tree; the server's HTML keeps closed groups hidden without JavaScript; axe's WCAG 2.2 A and AA rules pass in both themes; the page reflows at 320px with text at 200%.
