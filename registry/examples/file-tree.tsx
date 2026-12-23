// RemixCN File Tree: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, clientEntry, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { rovingFocus } from '#remixcn/lib/composite.ts'
import { disclosurePanel } from '#remixcn/lib/disclosure.ts'
import { ChevronRightIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { mergeStyles, moreContrast, transition } from '#remixcn/lib/styles.ts'

// The files an agent changed, as a tree of folders that open. Render the
// <ul> and <li> elements yourself, or let FileTreeItems render them from
// data, and give them the fileTree roles inside a fileTree.Context. The tree
// is one tab stop: the arrow keys move between the rows you can see, Right
// opens a folder or enters it, Left closes it or goes to its parent, Home and
// End jump, typing a name moves to it, and Enter or Space opens a folder or
// selects a file.
//
// Which folders are open and which file is selected is kept by path, so a
// tree whose entries change, move or get renamed keeps the right folders
// open and the right row focused. The roles run in the browser inside your
// client entry. Before that, the tree shows the folders it starts with open.

/** A file or folder, by its path from the tree's root, such as `app/routes/home.tsx`. */
export type FileTreeNode =
  | { type: 'file'; name: string; path: string }
  | { type: 'folder'; name: string; path: string; children: FileTreeNode[] }

/** Every folder's path in the tree, such as for `defaultExpanded` to start with all of them open. */
export function folderPaths(nodes: readonly FileTreeNode[]): string[] {
  return nodes.flatMap((node) => (node.type === 'folder' ? [node.path, ...folderPaths(node.children)] : []))
}

/** The paths after opening or closing one folder, in the order they were opened. */
export function toggleExpanded(expanded: readonly string[], path: string, open: boolean): string[] {
  let rest = expanded.filter((item) => item !== path)
  return open ? [...rest, path] : rest
}

/**
 * Announced from a folder before it opens or closes. It bubbles: `expanded`
 * is the open folders' paths after the change, `path` the folder's and `open`
 * its next state. Cancel it with `preventDefault()` to keep the folder as it
 * is. It takes the place of AI SDK Elements' `onExpandedChange`.
 */
export const FileTreeExpandedChangeEvent = defineChangeEvent(
  'remixcn:file-tree-expanded-change',
  (expanded: readonly string[], path: string, open: boolean) => ({ expanded, path, open }),
)
export type FileTreeExpandedChangeEvent = ChangeEventOf<typeof FileTreeExpandedChangeEvent>

/** Listens for `FileTreeExpandedChangeEvent` on the element it's mixed into, also as it bubbles from a folder inside. */
export const onFileTreeExpandedChange = FileTreeExpandedChangeEvent.on

/**
 * Announced from a file each time it's opened by a press, Enter or Space,
 * with its `path`, also when it's the selected one already, so a reader can
 * open it again. It bubbles, and `preventDefault()` keeps the current
 * selection. It takes the place of AI SDK Elements' `onSelect`.
 */
export const FileTreeSelectEvent = defineChangeEvent('remixcn:file-tree-select', (path: string) => ({ path }))
export type FileTreeSelectEvent = ChangeEventOf<typeof FileTreeSelectEvent>

/** Listens for `FileTreeSelectEvent` on the element it's mixed into, also as it bubbles from a file inside. */
export const onFileTreeSelect = FileTreeSelectEvent.on

export interface FileTreeContextProps {
  /** Names the ids of the tree's parts. Give one that stays the same on the server and in the browser. */
  id?: string
  /** The paths of the open folders, for a tree you control. Update it from `FileTreeExpandedChangeEvent`. */
  expanded?: readonly string[]
  /** The paths of the folders that start open. */
  defaultExpanded?: readonly string[]
  /** The selected file's path, or `null` for none, for a tree you control. Update it from `FileTreeSelectEvent`. */
  selected?: string | null
  /** The path of the file selected at the start. */
  defaultSelected?: string
  children?: RemixNode
}

export interface FileTreeItemOptions {
  /** The folder's or file's path, which keeps its state across changes and names its ids. */
  path: string
}

interface FileTreeState {
  isExpanded(path: string): boolean
  isSelected(path: string): boolean
  /** The id of the item at `path`, which its group's extends. */
  itemId(path: string): string
  /** Proposes the folder at `path` open or closed, announced from `target`. */
  toggle(path: string, open: boolean, target: EventTarget): boolean
  /** Proposes the file at `path` as the selected one, announced from `target`. */
  select(path: string, target: EventTarget): boolean
}

function sameList(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((item, index) => item === b[index])
}

function FileTreeContext(handle: Handle<FileTreeContextProps, FileTreeState>) {
  // The folder a proposed change opens or closes, which its event names.
  let proposal = { path: '', open: false }

  let expanded = controllable<readonly string[]>({
    value: () => handle.props.expanded,
    defaultValue: [...(handle.props.defaultExpanded ?? [])],
    change: (next) => new FileTreeExpandedChangeEvent(next, proposal.path, proposal.open),
    update: () => void handle.update(),
    equal: sameList,
  })

  let selected = controllable<string | null>({
    value: () => handle.props.selected,
    defaultValue: handle.props.defaultSelected ?? null,
    change: (path) => new FileTreeSelectEvent(path ?? ''),
    update: () => void handle.update(),
  })

  return () => {
    let { id = handle.id, children } = handle.props
    handle.context.set({
      isExpanded: (path) => expanded.value.includes(path),
      isSelected: (path) => selected.value === path,
      itemId: (path) => `${id}-${encodeURIComponent(path)}`,
      toggle(path, open, target) {
        if (expanded.value.includes(path) === open) return false
        proposal = { path, open }
        return expanded.set(toggleExpanded(expanded.value, path, open), target)
      },
      select(path, target) {
        if (selected.value !== path) return selected.set(path, target)
        return target.dispatchEvent(new FileTreeSelectEvent(path))
      },
    })
    return children
  }
}

function getTree(handle: { context: { get(type: any): unknown } }, part: string): FileTreeState {
  let tree = handle.context.get(FileTreeContext) as FileTreeState | undefined
  if (!tree) throw new Error(`fileTree.${part}() must be inside a fileTree.Context`)
  return tree
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const item = '[role="treeitem"]'

const listStyles = {
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  margin: 0,
  padding: 0,
  listStyle: 'none',
} as const

const rootStyles = css(
  mergeStyles(listStyles, {
    width: '100%',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
)

/** Whether `node` is one of this tree's items, not one of a tree inside it. */
function isItemOf(tree: HTMLElement, node: Element | null | undefined): node is HTMLElement {
  return !!node && node.matches(item) && node.closest('[role="tree"]') === tree
}

/** The item a press landed on, unless it landed in the item's group, such as its padding, or on a control or actions inside it. */
function pressedItem(tree: HTMLElement, target: EventTarget | null) {
  if (!(target instanceof Element)) return null
  let owner = target.closest(item)
  if (!isItemOf(tree, owner)) return null
  let inner = target.closest(`a[href], button, input, select, textarea, summary, [role="group"], ${item}`)
  return inner === owner ? owner : null
}

const rootMixin = createMixin<HTMLElement>((handle) => {
  // Enter, Space and a press open a folder or select a file; Right and Left open, enter, close and leave folders.
  function activate(row: HTMLElement) {
    let tree = getTree(handle, 'root')
    let path = row.dataset.path ?? ''
    if (row.hasAttribute('aria-expanded')) tree.toggle(path, row.getAttribute('aria-expanded') !== 'true', row)
    else tree.select(path, row)
  }

  let keys = on<HTMLElement, 'keydown'>('keydown', (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    let tree = event.currentTarget
    let row = event.target as Element
    if (!isItemOf(tree, row)) return

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      activate(row)
      return
    }

    let rtl = getComputedStyle(tree).direction === 'rtl'
    let inward = rtl ? 'ArrowLeft' : 'ArrowRight'
    let outward = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (event.key !== inward && event.key !== outward) return
    event.preventDefault()

    let isFolder = row.hasAttribute('aria-expanded')
    let open = row.getAttribute('aria-expanded') === 'true'
    if (event.key === inward) {
      if (!isFolder) return
      if (!open) activate(row)
      else row.querySelector<HTMLElement>(`:scope > [role="group"] > ${item}`)?.focus()
      return
    }

    if (open) {
      activate(row)
      return
    }
    let parent = row.parentElement?.closest<HTMLElement>(item)
    if (parent && tree.contains(parent)) parent.focus()
  })

  let press = on<HTMLElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    let row = pressedItem(event.currentTarget, event.target)
    if (row) activate(row)
  })

  return () => (
    <handle.element
      role="tree"
      mix={[
        attrs({ 'data-slot': 'file-tree' }),
        rootStyles,
        rovingFocus({ items: item, orientation: 'vertical', typeahead: true, loop: false }),
        keys,
        press,
      ]}
    />
  )
})

// An item with a row lets the row draw the focus ring that would otherwise
// surround its whole branch. An item without one keeps the theme's ring.
const rowDrawsRing = { '&:focus-visible:has(> [data-slot="file-tree-row"])': { outline: 'none' } }

const folderStyles = css({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  ...rowDrawsRing,
})

// A file's actions wrap below its row before the row gets narrower than 8rem.
const fileStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: space(1),
  minWidth: 0,
  ...rowDrawsRing,
})

const folderMixin = createMixin<HTMLElement, [options: FileTreeItemOptions]>((handle) => ({ path }) => {
  let tree = getTree(handle, 'folder')
  let id = tree.itemId(path)

  return (
    <handle.element
      role="treeitem"
      id={id}
      aria-expanded={tree.isExpanded(path) ? 'true' : 'false'}
      mix={[attrs({ 'data-slot': 'file-tree-folder', 'data-path': path }), folderStyles]}
    />
  )
})

const fileMixin = createMixin<HTMLElement, [options: FileTreeItemOptions]>((handle) => ({ path }) => {
  let tree = getTree(handle, 'file')
  let id = tree.itemId(path)

  return (
    <handle.element
      role="treeitem"
      id={id}
      aria-selected={tree.isSelected(path) ? 'true' : 'false'}
      mix={[attrs({ 'data-slot': 'file-tree-file', 'data-path': path }), fileStyles]}
    />
  )
})

const rowStyles = css(
  mergeStyles(
    {
      display: 'flex',
      alignItems: 'flex-start',
      gap: space(1),
      boxSizing: 'border-box',
      width: '100%',
      minWidth: 0,
      // A small ghost button's measures. One line fills 28px, and a long name wraps and grows the row.
      paddingBlock: `calc((${space(7)} - 2px - 1lh) / 2)`,
      paddingInline: space(2.5),
      border: '1px solid transparent',
      borderRadius: 'var(--radius-md)',
      backgroundClip: 'padding-box',
      color: 'var(--foreground)',
      fontSize: '0.8rem',
      overflowWrap: 'anywhere',
      cursor: 'default',
      userSelect: 'none',
      '& svg': { flexShrink: 0, width: '0.875rem', height: '1lh', pointerEvents: 'none' },
      '&:hover': {
        backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--muted) 50%, transparent))',
        color: 'var(--foreground)',
      },
      '&:active': { transform: 'translateY(1px)' },
      // Forced colors would draw every row's border, so only the selected row's outline shows there.
      '@media (forced-colors: active)': { borderColor: 'Canvas' },
      [`:where(${item}:not([aria-expanded])) > &`]: { flex: '1 1 8rem', width: 'auto' },
      // The selected file says so with a fill, with weight for more contrast, and with an outline that forced colors draws.
      ':where([aria-selected="true"]) > &': {
        backgroundColor: 'var(--accent)',
        color: 'var(--accent-foreground)',
        ...moreContrast({ fontWeight: 500 }),
        outline: '1px solid transparent',
        outlineOffset: '-1px',
      },
      // The theme's focus ring, for the item that has focus.
      [`:where(${item}:focus-visible) > &`]: { outline: '2px solid var(--ring)', outlineOffset: '2px' },
    },
    transition('background-color', 'color', 'transform'),
  ),
)

const rowMixin = createMixin<HTMLElement>((handle) => () => (
  <handle.element mix={[attrs({ 'data-slot': 'file-tree-row' }), rowStyles]} />
))

// A folder's entries sit a step in. Its display
// would show a closed group, so the hidden one takes none.
const groupStyles = css(mergeStyles(listStyles, { paddingInlineStart: space(4), '&[hidden]': { display: 'none' } }))

const groupMixin = createMixin<HTMLElement, [options: FileTreeItemOptions]>((handle) => ({ path }) => {
  let tree = getTree(handle, 'group')
  let id = tree.itemId(path)

  return (
    <handle.element
      role="group"
      mix={[
        attrs({ 'data-slot': 'file-tree-group', 'data-path': path }),
        groupStyles,
        disclosurePanel({
          open: tree.isExpanded(path),
          triggerId: id,
          panelId: `${id}-group`,
          setOpen: (open, target) => tree.toggle(path, open, target),
        }),
      ]}
    />
  )
})

// The chevron points onward, mirrors in right-to-left text, and turns down while its folder is open.
const chevronStyles = css({
  display: 'inline-flex',
  '& > svg': transition('transform'),
  ':where([aria-expanded="true"] > *) > & > svg': { transform: 'rotate(90deg)' },
  '&:dir(rtl) > svg': { transform: 'scaleX(-1)' },
  ':where([aria-expanded="true"] > *) > &:dir(rtl) > svg': { transform: 'scaleX(-1) rotate(90deg)' },
})

const chevronMixin = createMixin<HTMLElement>((handle) => () => (
  <handle.element aria-hidden="true" mix={[attrs({ 'data-slot': 'file-tree-chevron' }), chevronStyles]} />
))

const actionsStyles = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: space(1),
  marginInlineStart: 'auto',
})

// A group of its own keeps its controls' names out of the file's name.
const actionsMixin = createMixin<HTMLElement>((handle) => () => (
  <handle.element role="group" mix={[attrs({ 'data-slot': 'file-tree-actions' }), actionsStyles]} />
))

/** File Tree's roles, and the Context they share. */
export const fileTree = {
  /**
   * Holds which folders are open and which file is selected, by path, for
   * the parts inside it. It renders nothing: put it around the tree you
   * render.
   */
  Context: FileTreeContext,
  /**
   * Makes the `<ul>` you render the tree: `role="tree"`, one tab stop with
   * the arrow keys, Home, End and typeahead between the rows you can see,
   * Right and Left for folders, and Enter, Space or a press on an item to
   * open a folder or select a file. A control inside an item keeps its own
   * keys and presses. Give it a name, such as `aria-label`.
   */
  root(): MixInput<HTMLElement> {
    return rootMixin()
  },
  /**
   * Makes the `<li>` you render a folder: a `treeitem` with `aria-expanded`.
   * Put its row and its group in it: browsers name it by its row's text,
   * without its group's.
   */
  folder(options: FileTreeItemOptions): MixInput<HTMLElement> {
    return folderMixin(options)
  },
  /**
   * Makes the `<li>` you render a file: a `treeitem` with `aria-selected`.
   * Put its row in it, and its actions after the row.
   */
  file(options: FileTreeItemOptions): MixInput<HTMLElement> {
    return fileMixin(options)
  },
  /**
   * Makes the element you render a folder's or file's row, which holds its
   * icons and name. It draws the hover, the selected file's fill and the
   * focus ring of the item that has focus.
   */
  row(): MixInput<HTMLElement> {
    return rowMixin()
  },
  /**
   * Makes the `<ul>` you render inside a folder its group, with the folder's
   * `path`. It stays in the document while closed, hidden, and opens and
   * closes at once, as a collapsible's panel does.
   */
  group(options: FileTreeItemOptions): MixInput<HTMLElement> {
    return groupMixin(options)
  },
  /** Makes the element around a folder's chevron icon turn it while the folder is open. It's hidden from assistive technology. */
  chevron(): MixInput<HTMLElement> {
    return chevronMixin()
  },
  /**
   * Makes the element you render after a file's row a `group` that holds its
   * controls, such as a button that opens its diff. They keep their own tab
   * stops, keys and presses, and stay out of the file's name.
   */
  actions(): MixInput<HTMLElement> {
    return actionsMixin()
  },
}

/** Lucide's folder. */
export function FolderIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

/** Lucide's file. */
export function FileIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </Icon>
  )
}

/**
 * The folders and files of plain data, as `<li>` elements with their roles,
 * keyed by their paths. Render it inside your tree's `<ul>`.
 */
export function FileTreeItems(handle: Handle<{ nodes: readonly FileTreeNode[] }>) {
  return () =>
    handle.props.nodes.map((node) =>
      node.type === 'folder' ? (
        <li key={node.path} mix={fileTree.folder({ path: node.path })}>
          <span mix={fileTree.row()}>
            <span mix={fileTree.chevron()}>
              <ChevronRightIcon />
            </span>
            <FolderIcon />
            {node.name}
          </span>
          <ul mix={fileTree.group({ path: node.path })}>
            <FileTreeItems nodes={node.children} />
          </ul>
        </li>
      ) : (
        <li key={node.path} mix={fileTree.file({ path: node.path })}>
          <span mix={fileTree.row()}>
            <FileIcon />
            {node.name}
          </span>
        </li>
      ),
    )
}

const widthStyles = css({ width: '100%', maxWidth: '20rem' })
const selectionStyles = css({
  margin: 0,
  marginBlockStart: space(3),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})

const exampleFiles: FileTreeNode[] = [
  {
    type: 'folder',
    name: 'app',
    path: 'app',
    children: [
      { type: 'file', name: 'layout.tsx', path: 'app/layout.tsx' },
      { type: 'file', name: 'page.tsx', path: 'app/page.tsx' },
    ],
  },
  {
    type: 'folder',
    name: 'components',
    path: 'components',
    children: [
      {
        type: 'folder',
        name: 'ui',
        path: 'components/ui',
        children: [{ type: 'file', name: 'button.tsx', path: 'components/ui/button.tsx' }],
      },
      { type: 'file', name: 'login-form.tsx', path: 'components/login-form.tsx' },
    ],
  },
]

/**
 * The files of a change, every folder open, with one file selected. Picking
 * a file says which one, below the tree. Pass your own files as plain data.
 */
export const FileTreeExample = clientEntry(
  import.meta.url,
  function FileTreeExample(handle: Handle<{ files?: FileTreeNode[]; selected?: string }>) {
    let selected = handle.props.selected ?? 'components/ui/button.tsx'

    return () => {
      let files = handle.props.files ?? exampleFiles

      return (
        <div
          mix={[
            widthStyles,
            onFileTreeSelect((event) => {
              selected = event.path
              void handle.update()
            }),
          ]}
        >
          <fileTree.Context defaultExpanded={folderPaths(files)} selected={selected}>
            <ul aria-label="Changed files" mix={fileTree.root()}>
              <FileTreeItems nodes={files} />
            </ul>
          </fileTree.Context>
          <p mix={selectionStyles} aria-live="polite">
            Selected: {selected}
          </p>
        </div>
      )
    }
  },
)
