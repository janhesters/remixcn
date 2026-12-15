// Client entries of the Sources, Inline Citation and File Tree fixture page
// only: a tree whose entries change while the reader uses it, sources whose
// URLs mustn't become links, a citation whose card starts open, and the
// patterns in right-to-left text. The tests drive them.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import {
  FileIcon,
  FileTreeItems,
  FolderIcon,
  fileTree,
  folderPaths,
  onFileTreeExpandedChange,
  onFileTreeSelect,
} from '../../../registry/examples/file-tree.tsx'
import type { FileTreeNode } from '../../../registry/examples/file-tree.tsx'
import { inlineCitation } from '../../../registry/examples/inline-citation.tsx'
import { ArrowUpRightIcon, GlobeIcon, SourcesExample, sources } from '../../../registry/examples/sources.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gap: space(3), width: '100%', maxWidth: '20rem' })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
const logStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})
const textStyles = css({ margin: 0, maxWidth: '24rem', fontSize: 'var(--text-sm)', lineHeight: 1.625 })

const before: FileTreeNode[] = [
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
    name: 'lib',
    path: 'lib',
    children: [
      { type: 'file', name: 'format.ts', path: 'lib/format.ts' },
      { type: 'file', name: 'session.ts', path: 'lib/session.ts' },
    ],
  },
]

// The agent's next change: a new folder first, the two folders swapped, and
// a new file before the focused one.
const after: FileTreeNode[] = [
  {
    type: 'folder',
    name: 'docs',
    path: 'docs',
    children: [{ type: 'file', name: 'setup.md', path: 'docs/setup.md' }],
  },
  {
    type: 'folder',
    name: 'lib',
    path: 'lib',
    children: [
      { type: 'file', name: 'cookies.ts', path: 'lib/cookies.ts' },
      { type: 'file', name: 'format.ts', path: 'lib/format.ts' },
      { type: 'file', name: 'session.ts', path: 'lib/session.ts' },
    ],
  },
  {
    type: 'folder',
    name: 'app',
    path: 'app',
    children: [
      { type: 'file', name: 'layout.tsx', path: 'app/layout.tsx' },
      { type: 'file', name: 'page.tsx', path: 'app/page.tsx' },
    ],
  },
]

/**
 * A tree the agent changes: the button swaps in the next set of entries.
 * Folders start open but `lib`; the log lists every event the tree announced.
 */
export const ChangingFileTree = clientEntry(import.meta.url, function ChangingFileTree(handle: Handle) {
  let changed = false
  let log: string[] = []

  return () => (
    <div
      mix={[
        stackStyles,
        onFileTreeSelect((event) => {
          log = [...log, `selected ${event.path}`]
          void handle.update()
        }),
        onFileTreeExpandedChange((event) => {
          log = [...log, `open ${event.expanded.join(', ') || 'none'}`]
          void handle.update()
        }),
      ]}
    >
      <fileTree.Context defaultExpanded={['app', 'docs']}>
        <ul aria-label="Files the agent changes" mix={fileTree.root()}>
          <FileTreeItems nodes={changed ? after : before} />
        </ul>
      </fileTree.Context>
      <div mix={rowStyles}>
        <button
          mix={[
            button({ variant: 'outline', size: 'sm' }),
            on('click', () => {
              changed = !changed
              void handle.update()
            }),
          ]}
        >
          {changed ? 'Undo the change' : 'Apply the change'}
        </button>
      </div>
      <p data-log mix={logStyles}>
        {log.join('; ')}
      </p>
    </div>
  )
})

/**
 * A tree written by hand, whose open folders and selection its owner keeps,
 * with an action beside a file. Removing README.md clears the selection when
 * it was the selected file, with `null`.
 */
export const ControlledFileTree = clientEntry(import.meta.url, function ControlledFileTree(handle: Handle) {
  let expanded: readonly string[] = ['src']
  let selected: string | null = null
  let readme = true
  let opened = ''

  return () => (
    <div
      mix={[
        stackStyles,
        onFileTreeExpandedChange((event) => {
          expanded = event.expanded
          void handle.update()
        }),
        onFileTreeSelect((event) => {
          selected = event.path
          void handle.update()
        }),
      ]}
    >
      <fileTree.Context id="controlled-tree" expanded={expanded} selected={selected}>
        <ul aria-label="Files with actions" mix={fileTree.root()}>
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
                <span mix={fileTree.actions()}>
                  <button
                    mix={[
                      button({ variant: 'ghost', size: 'xs' }),
                      on('click', () => {
                        opened = 'src/index.ts'
                        void handle.update()
                      }),
                    ]}
                  >
                    Diff
                  </button>
                </span>
              </li>
            </ul>
          </li>
          {readme ? (
            <li mix={fileTree.file({ path: 'README.md' })}>
              <span mix={fileTree.row()}>
                <FileIcon />
                README.md
              </span>
            </li>
          ) : null}
        </ul>
      </fileTree.Context>
      <div mix={rowStyles}>
        <button
          disabled={!readme}
          mix={[
            button({ variant: 'outline', size: 'sm' }),
            on('click', () => {
              readme = false
              if (selected === 'README.md') selected = null
              void handle.update()
            }),
          ]}
        >
          Remove README.md
        </button>
      </div>
      <p data-log mix={logStyles}>
        Open: {expanded.join(', ') || 'none'}; selected: {selected ?? 'none'}
        {opened ? `; diff of ${opened}` : ''}
      </p>
    </div>
  )
})

/** Sources whose URLs come from anywhere: only http and https become links, and markup stays text. */
export const UnsafeSources = clientEntry(import.meta.url, function UnsafeSources() {
  return () => (
    <SourcesExample
      sources={[
        { url: 'javascript:alert(document.domain)', title: 'A script link' },
        { url: 'data:text/html,<b>hi</b>', title: 'A data link' },
        { url: 'https://docs.example.com/<b>tags</b>', title: '<img src=x onerror=alert(1)>' },
        { url: 'not a url' },
        { url: 'http://plain.example.com/page' },
      ]}
    />
  )
})

const hiddenStyles = css(visuallyHidden)

/** A citation whose card starts open, once the script runs, for the screenshots. */
export const OpenCitation = clientEntry(import.meta.url, function OpenCitation() {
  return () => (
    <p mix={textStyles}>
      The finished HTML streams into the same response.{' '}
      <hoverCard.Context defaultOpen>
        <a
          href="https://docs.example.com/reference/frame"
          target="_blank"
          rel="noreferrer"
          mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}
        >
          docs.example.com
          <span mix={hiddenStyles}> (opens in a new tab)</span>
        </a>
        <span mix={[inlineCitation.card(), hoverCard.content()]}>
          <span mix={inlineCitation.source()}>
            <span mix={inlineCitation.title()}>Frame</span>
            <span mix={inlineCitation.description()}>Shows a fallback until the content inside it has loaded.</span>
            <a
              href="https://docs.example.com/reference/frame"
              target="_blank"
              rel="noreferrer"
              mix={inlineCitation.link()}
            >
              docs.example.com
              <span mix={hiddenStyles}> (opens in a new tab)</span>
            </a>
            <q mix={inlineCitation.quote()}>The finished HTML replaces the fallback in the same response.</q>
          </span>
        </span>
      </hoverCard.Context>
    </p>
  )
})

/** A citation whose only URL mustn't be a link: the chip is a button that opens the card. */
export const ButtonCitation = clientEntry(import.meta.url, function ButtonCitation() {
  return () => (
    <p mix={textStyles}>
      Notes from a meeting.{' '}
      <hoverCard.Context>
        <button mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 10, closeDelay: 100 })]}>
          javascript:alert(1)
        </button>
        <span mix={[inlineCitation.card(), hoverCard.content()]}>
          <span mix={inlineCitation.source()}>
            <span mix={inlineCitation.title()}>Meeting notes</span>
            <span mix={inlineCitation.description()}>Kept as text.</span>
            <span mix={inlineCitation.description()}>javascript:alert(1)</span>
          </span>
        </span>
      </hoverCard.Context>
    </p>
  )
})

const arabicFiles: FileTreeNode[] = [
  {
    type: 'folder',
    name: 'app',
    path: 'app',
    children: [
      {
        type: 'folder',
        name: 'routes',
        path: 'app/routes',
        children: [{ type: 'file', name: 'home.tsx', path: 'app/routes/home.tsx' }],
      },
      { type: 'file', name: 'root.tsx', path: 'app/root.tsx' },
    ],
  },
]

/** The tree and sources in right-to-left text, with Arabic labels. */
export const RightToLeft = clientEntry(import.meta.url, function RightToLeft() {
  return () => (
    <div mix={stackStyles}>
      <fileTree.Context defaultExpanded={folderPaths(arabicFiles)} defaultSelected="app/root.tsx">
        <ul aria-label="الملفات المعدلة" mix={fileTree.root()}>
          <FileTreeItems nodes={arabicFiles} />
        </ul>
      </fileTree.Context>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[sources.trigger({ count: 2 }), collapsible.trigger()]}>
            <GlobeIcon />
            المصادر المستخدمة: 2
          </button>
          <ul mix={[sources.content(), collapsible.panel()]}>
            <li>
              <a href="https://docs.example.com/ar/install" target="_blank" rel="noreferrer" mix={sources.source()}>
                تثبيت المشروع
                <span mix={hiddenStyles}> (يفتح في علامة تبويب جديدة)</span>
                <ArrowUpRightIcon />
              </a>
            </li>
            <li>
              <a href="https://www.example.net/ar/cli" target="_blank" rel="noreferrer" mix={sources.source()}>
                example.net
                <span mix={hiddenStyles}> (يفتح في علامة تبويب جديدة)</span>
                <ArrowUpRightIcon />
              </a>
            </li>
          </ul>
        </div>
      </collapsible.Context>
    </div>
  )
})
