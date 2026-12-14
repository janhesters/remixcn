// A block in the gallery, after shadcn/ui's block viewer (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the file): a toolbar with Preview and Code,
// the block's description, its widths, a link that opens its preview page in
// a new tab, a reload, and a button that copies its add command, over its
// preview page in a frame. The frame sits in a resizable panel, so the
// widths and a drag lay the block out as a narrower window would, and it
// runs, keeps its focus and handles its links apart from the gallery. It
// follows the site's theme through the theme keeper, which listens for the
// saved choice.
//
// The block's description line, its command as text and the Code view's
// files are the page's own content beside this entry, so the gallery carries
// each file once: BlockFiles lists them, and the rules of the block's section
// show the one it marks while this entry shows Code.
// Without scripting, the frame keeps the whole width, the command and every
// file show, and only the controls that need a script hide.
import { attrs, clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, Icon } from '../../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { button } from '../../../../registry/ui/button.tsx'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  resizableLayoutChangeType,
} from '../../../../registry/ui/resizable.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { Tabs, TabsList, TabsTrigger, tabsChangeType } from '../../../../registry/ui/tabs.tsx'
import { ToggleGroup, ToggleGroupItem, toggleGroupChangeType } from '../../../../registry/ui/toggle-group.tsx'

import { highlightShown, repaintSelection } from './highlight-on-open.ts'

/** The frame's widths, as shares of the stage, as the reference's toggles resize its panel, with each toggle's name and icon. */
export const previewWidths = {
  desktop: { label: 'Desktop', size: 100, Icon: MonitorIcon },
  tablet: { label: 'Tablet', size: 60, Icon: TabletIcon },
  mobile: { label: 'Mobile', size: 30, Icon: PhoneIcon },
} as const

export type PreviewWidth = keyof typeof previewWidths

const widthOrder: PreviewWidth[] = ['desktop', 'tablet', 'mobile']

export type BlockView = 'preview' | 'code'

/**
 * The ids of a block's views, from its name, so blocks on one page never
 * share one: the tabs' own, which Tabs derives each tab's id from, each
 * tab's, and each view's panel, which its tab controls and which its tab
 * names. The Code panel is the page's own content beside the viewer.
 */
export function blockViewIds(name: string) {
  let tabs = `${name}-views`
  return {
    tabs,
    tab: (view: BlockView) => `${tabs}-tab-${view}`,
    panel: (view: BlockView) => `${name}-${view}`,
  }
}

/** How long the copy button shows that it copied, as Code Block's does. */
const copiedFor = 2000

const hidden = css(visuallyHidden)

function MonitorIcon() {
  return () => (
    <Icon>
      <rect x="2.5" y="3.5" width="19" height="13" rx="2" />
      <path d="M8 20.5h8M12 16.5v4" />
    </Icon>
  )
}

function TabletIcon() {
  return () => (
    <Icon>
      <rect x="4.5" y="2.5" width="15" height="19" rx="2" />
      <path d="M11.5 18h1" />
    </Icon>
  )
}

function PhoneIcon() {
  return () => (
    <Icon>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2" />
      <path d="M11.5 18h1" />
    </Icon>
  )
}

function OpenIcon() {
  return () => (
    <Icon>
      <path d="M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16" />
      <rect x="8" y="9" width="8" height="6" rx="1" />
    </Icon>
  )
}

function ReloadIcon() {
  return () => (
    <Icon>
      <path d="M20.5 12a8.5 8.5 0 1 1-2.5-6" />
      <path d="M20.5 3.5V9H15" />
    </Icon>
  )
}

function TerminalIcon() {
  return () => (
    <Icon>
      <path d="m4.5 17 5-5-5-5M12 19h7.5" />
    </Icon>
  )
}

export interface BlockViewerProps {
  /** The block's name, such as `sidebar-07`, which its section's heading has as its id. */
  name: string
  /** The block's title, such as "Sidebar 07", which names its controls and frame. */
  title: string
  /** What the block is, from its registry item. */
  description: string
  /** The page that renders the block alone, which the new-tab link opens. */
  src: string
  /** The page the frame shows, when it isn't `src`, such as one that keeps a dialog from opening on load. */
  frame?: string
  /** The command that adds it, which the copy button copies. */
  command: string
}

/** The block's toolbar, and its preview in a frame whose width the toolbar picks. */
export const BlockViewer = clientEntry(import.meta.url, function BlockViewer(handle: Handle<BlockViewerProps>) {
  let view: BlockView = 'preview'
  let width: PreviewWidth = 'desktop'
  let size: number = previewWidths.desktop.size
  // Each reload gives the frame a new key, so only this block's page loads again.
  let reloads = 0
  let ready = false
  let copied = false
  let copyFailed = false
  let attempt = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let root: HTMLElement | undefined

  handle.signal.addEventListener('abort', () => clearTimeout(timer))

  let start = ref<HTMLDivElement>((node) => {
    root = node
    ready = true
    void handle.update()
  })

  let pickView = on<HTMLDivElement, typeof tabsChangeType>(tabsChangeType, (event) => {
    if (event.defaultPrevented || (event.value !== 'preview' && event.value !== 'code')) return
    view = event.value
    void handle.update().then(() => {
      let section = root?.closest('[data-docs-block]')
      if (view !== 'code' || !section) return
      highlightShown(section)
      repaintSelection(section)
    })
  })

  let pickWidth = on<HTMLDivElement, typeof toggleGroupChangeType>(toggleGroupChangeType, (event) => {
    // One width is always chosen: pressing the chosen one again gives the frame that width back, after a drag.
    let next = event.value[0] ?? width
    if (!(next in previewWidths)) return
    width = next as PreviewWidth
    size = previewWidths[width].size
    view = 'preview'
    void handle.update()
  })

  let drag = on<HTMLDivElement, typeof resizableLayoutChangeType>(resizableLayoutChangeType, (event) => {
    let next = event.layout[`${handle.props.name}-frame`]
    if (next === undefined) return
    size = next
    void handle.update()
  })

  let reload = on<HTMLButtonElement, 'click'>('click', () => {
    reloads++
    void handle.update()
  })

  let copy = on<HTMLButtonElement, 'click'>('click', () => {
    let current = ++attempt
    clearTimeout(timer)
    copied = false
    copyFailed = false
    // Clears the last status first, so the next one is announced again.
    let cleared = handle.update()
    let write: Promise<void>
    try {
      write = navigator.clipboard.writeText(handle.props.command)
    } catch (error) {
      write = Promise.reject(error)
    }
    let settle = async (worked: boolean) => {
      await cleared
      if (current !== attempt || handle.signal.aborted) return
      copied = worked
      copyFailed = !worked
      if (worked) {
        timer = setTimeout(() => {
          copied = false
          void handle.update()
        }, copiedFor)
      }
      void handle.update()
    }
    write.then(
      () => settle(true),
      () => settle(false),
    )
  })

  return () => {
    let { name, title, description, src, frame, command } = handle.props
    let frameId = `${name}-frame`
    let restId = `${name}-rest`
    let views = blockViewIds(name)
    let shown = command.replace('shadcn@latest', 'shadcn')
    let status = copied ? `Copied ${command}` : copyFailed ? `Couldn't copy ${command}` : ''
    // Until this entry runs, the views and widths do nothing, and the fallback hides them once it's two
    // seconds late, which would take a keyboard reader's focus with them. So they take no focus until then.
    let waiting = ready ? undefined : true

    return (
      <div
        data-docs-block-viewer=""
        data-docs-unsearched=""
        data-view={view}
        data-width={width}
        data-docs-ready={ready ? '' : undefined}
        mix={start}
      >
        <div data-docs-block-toolbar="">
          <Tabs id={views.tabs} value={view} inert={waiting} data-docs-block-views="" mix={pickView}>
            <TabsList aria-label={`View of ${title}`}>
              <TabsTrigger value="preview" mix={attrs({ 'aria-controls': views.panel('preview') })}>
                Preview
              </TabsTrigger>
              <TabsTrigger value="code" mix={attrs({ 'aria-controls': views.panel('code') })}>
                Code
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div role="none" data-docs-block-separator="views" mix={separator({ orientation: 'vertical' })} />
          <a href={`#${name}`} data-docs-block-description="">
            {description.replace(/\.$/, '')}
          </a>
          <div data-docs-block-tools="">
            <div data-docs-block-frame-tools="">
              <ToggleGroup
                variant="default"
                size="sm"
                spacing={1}
                value={[width]}
                aria-label={`Preview width of ${title}`}
                inert={waiting}
                data-docs-block-widths=""
                mix={pickWidth}
              >
                {widthOrder.map((key) => {
                  let { label, Icon } = previewWidths[key]
                  return (
                    <ToggleGroupItem key={key} value={key} aria-label={label} title={label}>
                      <Icon />
                    </ToggleGroupItem>
                  )
                })}
              </ToggleGroup>
              <div role="none" data-docs-block-separator="widths" mix={separator({ orientation: 'vertical' })} />
              <a
                href={src}
                target="_blank"
                title="Open in New Tab"
                data-docs-block-open=""
                mix={button({ variant: 'ghost', size: 'icon-xs' })}
              >
                <OpenIcon />
                <span mix={hidden}>Open {title} in a new tab</span>
              </a>
              <div role="none" data-docs-block-separator="open" mix={separator({ orientation: 'vertical' })} />
              <button
                title="Refresh Preview"
                aria-label={`Reload the ${title} preview`}
                disabled={!ready}
                data-docs-block-reload=""
                mix={[button({ variant: 'ghost', size: 'icon-xs' }), reload]}
              >
                <ReloadIcon />
              </button>
            </div>
            <div role="none" data-docs-block-separator="tools" mix={separator({ orientation: 'vertical' })} />
            <button
              disabled={!ready}
              data-docs-block-copy=""
              data-copied={copied ? '' : undefined}
              mix={[button({ variant: 'outline', size: 'sm' }), copy]}
            >
              {copied ? <CheckIcon data-icon="inline-start" /> : <TerminalIcon />}
              <span mix={hidden}>Copy </span>
              <span>{shown}</span>
            </button>
            <span role="status" mix={hidden}>
              {status}
            </span>
          </div>
        </div>
        <div
          id={views.panel('preview')}
          role="tabpanel"
          aria-labelledby={views.tab('preview')}
          data-docs-block-stage=""
        >
          <ResizablePanelGroup layout={{ [frameId]: size, [restId]: 100 - size }} mix={drag}>
            <ResizablePanel id={frameId} defaultSize={100} minSize={30} data-docs-block-frame-panel="">
              <iframe
                key={reloads}
                src={frame ?? src}
                title={`${title} preview`}
                loading="lazy"
                data-docs-block-frame=""
                data-reloads={reloads}
              />
            </ResizablePanel>
            <ResizableHandle aria-label={`Width of the ${title} preview`} data-docs-block-handle="" />
            <ResizablePanel id={restId} defaultSize={0} minSize={0} />
          </ResizablePanelGroup>
        </div>
      </div>
    )
  }
})

export interface BlockFilesProps {
  /** The block's name, which its file panes' ids start with. */
  name: string
  title: string
  /** Where each file installs, in the block's order, page first. */
  files: string[]
  /** The tree of those paths, as fileTree() builds it. */
  tree: FileTreeEntry[]
}

/** A folder or a file of the Code view's list. */
export interface FileTreeEntry {
  /** A file's name, or a folder's path below its parent, such as `app/ui/public`. */
  name: string
  /** A file's index in the block's files. */
  file?: number
  children?: FileTreeEntry[]
}

/** The id of a block's file pane, which its button in the list controls. */
export function filePaneId(name: string, index: number) {
  return `${name}-file-${index}`
}

function FileIcon() {
  return () => (
    <Icon>
      <path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8z" />
      <path d="M14 2.5V8h5.5" />
    </Icon>
  )
}

function FolderIcon() {
  return () => (
    <Icon>
      <path d="M3.5 6.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />
    </Icon>
  )
}

const depthStyle = (depth: number) => ({ '--docs-block-depth': String(depth) })

/**
 * The Code view's list of the block's files, as a tree of the folders they
 * install in. Choosing a file shows its pane, which the block's section
 * shows by the file this list marks as current.
 */
export const BlockFiles = clientEntry(import.meta.url, function BlockFiles(handle: Handle<BlockFilesProps>) {
  let selected = 0
  let ready = false
  let root: HTMLElement | undefined

  let start = ref<HTMLElement>((node) => {
    root = node
    ready = true
    void handle.update()
  })

  let choose = (index: number) =>
    on<HTMLButtonElement, 'click'>('click', () => {
      selected = index
      void handle.update().then(() => {
        let section = root?.closest('[data-docs-block]')
        if (!section) return
        highlightShown(section)
        repaintSelection(section)
      })
    })

  return () => {
    let { name, title, files, tree } = handle.props

    let render = (entries: FileTreeEntry[], depth: number) => (
      <ul data-docs-block-tree-list="">
        {entries.map((entry) =>
          entry.file === undefined ? (
            <li key={`folder-${entry.name}`}>
              <span data-docs-block-folder="" style={depthStyle(depth)}>
                <FolderIcon />
                <span>{entry.name}</span>
              </span>
              {render(entry.children ?? [], depth + 1)}
            </li>
          ) : (
            <li key={`file-${entry.file}`}>
              <button
                type="button"
                aria-current={entry.file === selected ? 'true' : undefined}
                aria-controls={filePaneId(name, entry.file)}
                aria-label={files[entry.file]}
                data-docs-block-file-button={entry.file}
                style={depthStyle(depth)}
                mix={choose(entry.file)}
              >
                <FileIcon />
                <span>{entry.name}</span>
              </button>
            </li>
          ),
        )}
      </ul>
    )

    return (
      <nav
        aria-label={`Files of ${title}`}
        data-docs-block-tree=""
        data-docs-ready={ready ? '' : undefined}
        mix={start}
      >
        <p data-docs-block-tree-title="">Files</p>
        {render(tree, 0)}
      </nav>
    )
  }
})
