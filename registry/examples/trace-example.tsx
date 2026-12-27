// RemixCN Trace examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { ChevronRightIcon, CircleAlertIcon, CircleCheckIcon, Icon, SearchIcon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { mirrorInRtl, visuallyHidden } from '#remixcn/lib/styles.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent, CodeBlockLine } from '#remixcn/ui/code-block.tsx'
import type { CodeBlockLineVariant } from '#remixcn/ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { sheet } from '#remixcn/ui/sheet.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'
import type { TraceStatus } from '#remixcn/ui/trace.tsx'

// Examples without a collapsible, dialog or simulated run render on the
// server only. The others handle events, so each is a client entry. Before
// the browser runs one, it shows the rows as they start.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const preWrapStyles = css({ whiteSpace: 'pre-wrap' })
const badgesStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(1.5) })
const outputStyles = css({ maxHeight: '16rem' })
const monoStyles = css({ fontFamily: 'var(--font-mono)' })
const onwardStyles = css(mirrorInRtl)
const visuallyHiddenStyles = css(visuallyHidden)
const openStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
})
const openButtonStyles = css({ alignSelf: 'flex-start' })
const turnStyles = css({ display: 'flex', flexDirection: 'column', gap: space(2), '& > p': { margin: 0 } })
const sheetListStyles = css({
  display: 'grid',
  gap: space(2),
  margin: 0,
  paddingInline: space(4),
  listStyle: 'none',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  overflowWrap: 'anywhere',
})
const diffStyles = css({ marginInline: space(4), marginBlockEnd: space(4) })
const hunkStyles = css({ color: 'var(--muted-foreground)' })
const chatStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  minHeight: '18rem',
  paddingBlock: space(6),
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const answerStyles = css({ gap: space(4) })
const sendStyles = css({ marginBlockStart: 'auto', alignSelf: 'flex-start' })

function TerminalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </Icon>
  )
}

function FileTextIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </Icon>
  )
}

function FilePenIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </Icon>
  )
}

function FilePlusIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M9 15h6" />
      <path d="M12 18v-6" />
    </Icon>
  )
}

function FolderSearchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" />
      <path d="m21 21-1.9-1.9" />
      <circle cx="17" cy="17" r="3" />
    </Icon>
  )
}

function GlobeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </Icon>
  )
}

/** A brain, for a step of thinking. */
function BrainIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
      <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
      <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
      <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
      <path d="M6 18a4 4 0 0 1-1.967-.516" />
      <path d="M19.967 17.484A4 4 0 0 1 18 18" />
    </Icon>
  )
}

function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </Icon>
  )
}

function CircleIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="10" />
    </Icon>
  )
}

function GitBranchIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </Icon>
  )
}

function GitCommitHorizontalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="3" />
      <line x1="3" x2="9" y1="12" y2="12" />
      <line x1="15" x2="21" y1="12" y2="12" />
    </Icon>
  )
}

/** A chevron after the title, for a row that opens something elsewhere. It mirrors in right-to-left text. */
function OnwardIcon() {
  return () => (
    <span mix={[trace.icon(), onwardStyles]}>
      <ChevronRightIcon />
    </span>
  )
}

/** A link row to another site, which says it opens a new tab. */
function SourceLink(handle: Handle<{ href: string; title: string }>) {
  return () => (
    <a href={handle.props.href} target="_blank" rel="noreferrer">
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <GlobeIcon />
        </span>
        <span mix={trace.title()}>
          {handle.props.title}
          <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </span>
        <span mix={[trace.icon(), onwardStyles]}>
          <ArrowUpRightIcon />
        </span>
      </span>
    </a>
  )
}

function VisuallyHidden(handle: Handle<{ children?: RemixNode }>) {
  return () => <span mix={visuallyHiddenStyles}>{handle.props.children}</span>
}

function Output(handle: Handle<{ children: string; failed?: boolean }>) {
  return () => (
    <div mix={codeBlock({ variant: handle.props.failed ? 'destructive' : 'default', size: 'sm' })}>
      <CodeBlockContent wrap mix={outputStyles}>
        {handle.props.children}
      </CodeBlockContent>
    </div>
  )
}

/** One line on its own: plain text, not a tab stop. */
export function TraceStatic() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <GitBranchIcon />
        </span>
        <span mix={trace.title()}>Created branch fix/frozen-lockfile</span>
      </span>
    </div>
  )
}

/** Done, failed, running and not started. Each title says its state, and the icons differ by shape. */
export function TraceStatus() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <CircleCheckIcon />
        </span>
        <span mix={trace.title()}>Ran pnpm install</span>
      </span>
      <span mix={trace.line({ status: 'error' })}>
        <span mix={trace.icon()}>
          <CircleAlertIcon />
        </span>
        <span mix={trace.title()}>Failed to run pnpm lint</span>
        <span mix={trace.status()}>{traceStatusWords('error')}</span>
      </span>
      <span mix={trace.line({ status: 'running' })}>
        <span mix={trace.icon()}>
          <Spinner decorative />
        </span>
        <span mix={trace.title()}>Running pnpm build</span>
        <span mix={trace.status()}>{traceStatusWords('running')}</span>
      </span>
      <span mix={trace.line({ status: 'pending' })}>
        <span mix={trace.icon()}>
          <CircleIcon />
        </span>
        <span mix={trace.title()}>Run pnpm test</span>
        <span mix={trace.status()}>{traceStatusWords('pending')}</span>
      </span>
    </div>
  )
}

/** A diff stat, a duration and a count after the titles. A long title wraps. */
export function TraceDescriptionDemo() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <FilePenIcon />
        </span>
        <span mix={trace.title()}>Edited components/settings/notification-preferences-form.tsx</span>
        <span mix={[trace.description(), monoStyles]}>+48 −12</span>
      </span>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <TerminalIcon />
        </span>
        <span mix={trace.title()}>Ran pnpm test</span>
        <span mix={trace.description()}>14s</span>
      </span>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <SearchIcon />
        </span>
        <span mix={trace.title()}>Searched for useChat</span>
        <span mix={trace.description()}>8 results</span>
      </span>
    </div>
  )
}

/** Rows next to each other in one list. */
export function TraceGroupDemo() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <SearchIcon />
        </span>
        <span mix={trace.title()}>Searched for minimumReleaseAge</span>
      </span>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <FileTextIcon />
        </span>
        <span mix={trace.title()}>Read pnpm-workspace.yaml</span>
      </span>
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <TerminalIcon />
        </span>
        <span mix={trace.title()}>Ran pnpm install</span>
      </span>
    </div>
  )
}

/** Native links: one to this page, one to another site in a new tab. */
export function TraceLink() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <a href="#example-link">
        <span mix={trace.line()}>
          <span mix={trace.icon()}>
            <FileTextIcon />
          </span>
          <span mix={trace.title()}>Read apps/v4/lib/docs.ts</span>
          <OnwardIcon />
        </span>
      </a>
      <SourceLink href="https://example.com/docs/install" title="Install the CLI | example.com" />
    </div>
  )
}

/** A row that expands to show a command's output. */
export const TraceCollapsibleDemo = clientEntry(import.meta.url, function TraceCollapsibleDemo() {
  return () => (
    <collapsible.Context>
      <div mix={widthStyles}>
        <button mix={[trace.trigger(), collapsible.trigger()]}>
          <span mix={trace.line()}>
            <span mix={trace.icon()}>
              <TerminalIcon />
            </span>
            <span mix={trace.title()}>Ran node --version</span>
          </span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <Output>{'$ node --version\nv24.18.0'}</Output>
        </div>
      </div>
    </collapsible.Context>
  )
})

/**
 * A row that starts open, and one its owner controls: the button and the
 * row's own trigger both change it, through the change event.
 */
export const TraceOpen = clientEntry(import.meta.url, function TraceOpen(handle: Handle) {
  let open = false

  function toggle(next: boolean) {
    open = next
    void handle.update()
  }

  return () => (
    <div mix={openStyles}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>Ran node --version</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <Output>{'$ node --version\nv24.18.0'}</Output>
          </div>
        </div>
      </collapsible.Context>
      <collapsible.Context open={open}>
        <div mix={onCollapsibleChange((event) => toggle(event.open))}>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <TerminalIcon />
              </span>
              <span mix={trace.title()}>Ran pnpm --version</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <Output>{'$ pnpm --version\n10.33.4'}</Output>
          </div>
        </div>
      </collapsible.Context>
      <button mix={[button({ variant: 'outline', size: 'sm' }), openButtonStyles, on('click', () => toggle(!open))]}>
        {open ? 'Hide' : 'Show'} the pnpm output
      </button>
    </div>
  )
})

const searchResults = [
  { title: 'Caching build outputs', href: 'https://example.com/docs/caching' },
  { title: 'Image optimization reference', href: 'https://example.com/docs/images' },
  { title: 'Deploy hooks and cache keys', href: 'https://example.com/docs/deploy-hooks' },
]

/** A row that opens a dialog. The dialog owns its open state, Escape and the return of focus. */
export const TraceDialog = clientEntry(import.meta.url, function TraceDialog() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <dialog.Context>
        <button mix={dialog.trigger()}>
          <span mix={trace.line()}>
            <span mix={trace.icon()}>
              <GlobeIcon />
            </span>
            <span mix={trace.title()}>Searched the web for cache keys</span>
            <OnwardIcon />
          </span>
        </button>
        <dialog mix={dialog.content()}>
          <div mix={dialog.header()}>
            <h2 mix={dialog.title()}>Searched the web for cache keys</h2>
            <p mix={dialog.description()}>Three results were used in the response.</p>
          </div>
          <div mix={trace()}>
            {searchResults.map((result) => (
              <SourceLink key={result.href} href={result.href} title={result.title} />
            ))}
          </div>
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Context>
    </div>
  )
})

/** A row that opens a sheet with the files it read. Drawer and Popover work the same way. */
export const TraceSheet = clientEntry(import.meta.url, function TraceSheet() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <dialog.Context>
        <button mix={dialog.trigger()}>
          <span mix={trace.line()}>
            <span mix={trace.icon()}>
              <FolderSearchIcon />
            </span>
            <span mix={trace.title()}>Explored 4 files</span>
            <OnwardIcon />
          </span>
        </button>
        <dialog mix={sheet.content()}>
          <div mix={sheet.header()}>
            <h2 mix={dialog.title()}>Explored 4 files</h2>
            <p mix={dialog.description()}>Files read while preparing the response.</p>
          </div>
          <ul mix={sheetListStyles}>
            <li>apps/v4/lib/docs.ts</li>
            <li>apps/v4/lib/components.ts</li>
            <li>apps/v4/next.config.mjs</li>
            <li>apps/v4/package.json</li>
          </ul>
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sheet.close()]}>
            <XIcon label="Close" />
          </button>
        </dialog>
      </dialog.Context>
    </div>
  )
})

const sources = [
  { title: 'Install the CLI | example.com', href: 'https://example.com/docs/install' },
  { title: 'create-app | packages.example.com', href: 'https://packages.example.com/create-app' },
  { title: 'Settings: minimumReleaseAge | example.com', href: 'https://example.com/settings#minimum-release-age' },
]

/** A row whose detail is a list of link rows. */
export const TraceSources = clientEntry(import.meta.url, function TraceSources() {
  return () => (
    <collapsible.Context defaultOpen>
      <div mix={widthStyles}>
        <button mix={[trace.trigger(), collapsible.trigger()]}>
          <span mix={trace.line()}>
            <span mix={trace.icon()}>
              <GlobeIcon />
            </span>
            <span mix={trace.title()}>Used {sources.length} sources</span>
          </span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <div mix={trace()}>
            {sources.map((source) => (
              <SourceLink key={source.href} href={source.href} title={source.title} />
            ))}
          </div>
        </div>
      </div>
    </collapsible.Context>
  )
})

/**
 * A chain of thought: a summary that expands into the steps behind it. The
 * summary's status and title follow its steps, and its kept detail keeps
 * their state while it's closed.
 */
export const TraceSteps = clientEntry(import.meta.url, function TraceSteps() {
  return () => (
    <collapsible.Context defaultOpen>
      <div mix={widthStyles}>
        <button mix={[trace.trigger(), collapsible.trigger()]}>
          <span mix={trace.line({ status: 'running' })}>
            <span mix={trace.title()}>Looking into the slow deploy</span>
            <span mix={trace.status()}>{traceStatusWords('running')}</span>
          </span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <div mix={trace()}>
            <collapsible.Context>
              <div>
                <button mix={[trace.trigger(), collapsible.trigger()]}>
                  <span mix={trace.line()}>
                    <span mix={trace.icon()}>
                      <SearchIcon />
                    </span>
                    <span mix={trace.title()}>Searched for the checkout build log</span>
                  </span>
                </button>
                <div mix={[trace.content(), badgesStyles, collapsible.panel()]}>
                  <span mix={badge({ variant: 'secondary' })}>docs.example.com</span>
                  <span mix={badge({ variant: 'secondary' })}>status.example.com</span>
                </div>
              </div>
            </collapsible.Context>
            <a href="#example-steps">
              <span mix={trace.line()}>
                <span mix={trace.icon()}>
                  <FileTextIcon />
                </span>
                <span mix={trace.title()}>Read the last twelve deploys</span>
                <OnwardIcon />
              </span>
            </a>
            <collapsible.Context>
              <div>
                <button mix={[trace.trigger(), collapsible.trigger()]}>
                  <span mix={trace.line({ status: 'running' })}>
                    <span mix={trace.icon()}>
                      <SearchIcon />
                    </span>
                    <span mix={trace.title()}>Searching for the cache key</span>
                    <span mix={trace.status()}>{traceStatusWords('running')}</span>
                  </span>
                </button>
                <div mix={[trace.content(), collapsible.panel()]}>
                  <Output>cache key image optimization</Output>
                </div>
              </div>
            </collapsible.Context>
          </div>
        </div>
      </div>
    </collapsible.Context>
  )
})

const changedFiles = [
  {
    path: 'app/login/page.tsx',
    added: false,
    additions: 2,
    deletions: 2,
    diff: [
      '@@ -14,7 +14,7 @@ export default async function LoginPage({',
      '   searchParams,',
      ' }) {',
      '   const { next } = await searchParams',
      '-  const redirectTo =',
      '-    next && next.startsWith("/") ? next : "/"',
      '+  const redirectTo = safeRedirect(next)',
      '+',
      '   return <LoginForm redirectTo={redirectTo} />',
      ' }',
    ],
  },
  {
    path: 'lib/auth/redirect.ts',
    added: true,
    additions: 7,
    deletions: 0,
    diff: [
      '@@ -0,0 +1,7 @@',
      '+export function safeRedirect(next: string | undefined) {',
      '+  if (!next || !next.startsWith("/") || next.startsWith("//")) {',
      '+    return "/"',
      '+  }',
      '+',
      '+  return next',
      '+}',
    ],
  },
]

function lineVariant(line: string): CodeBlockLineVariant {
  return line.startsWith('+') ? 'added' : line.startsWith('-') ? 'removed' : 'default'
}

function Diff(handle: Handle<{ lines: string[] }>) {
  return () => (
    <div mix={[codeBlock(), diffStyles]}>
      <CodeBlockContent>
        {handle.props.lines.map((line, index) =>
          line.startsWith('@@') ? (
            <CodeBlockLine key={index} mix={hunkStyles}>
              {line}
            </CodeBlockLine>
          ) : (
            <CodeBlockLine key={index} variant={lineVariant(line)}>
              {line.slice(1)}
            </CodeBlockLine>
          ),
        )}
      </CodeBlockContent>
    </div>
  )
}

/** A commit: a row for each changed file, with its line counts, that opens its diff in a sheet. */
export const TraceCommit = clientEntry(import.meta.url, function TraceCommit() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <GitCommitHorizontalIcon />
              </span>
              <span mix={trace.title()}>Committed a1b2c3: Fix the login redirect</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={trace()}>
              {changedFiles.map((file) => (
                <dialog.Context key={file.path}>
                  <button mix={dialog.trigger()}>
                    <span mix={trace.line()}>
                      <span mix={trace.icon()}>{file.added ? <FilePlusIcon /> : <FilePenIcon />}</span>
                      <span mix={trace.title()}>
                        {file.added ? 'Added' : 'Edited'} {file.path}
                      </span>
                      <span mix={[trace.description(), monoStyles]}>
                        +{file.additions} −{file.deletions}
                      </span>
                      <OnwardIcon />
                    </span>
                  </button>
                  <dialog mix={sheet.content()}>
                    <div mix={sheet.header()}>
                      <h2 mix={[dialog.title(), monoStyles]}>{file.path}</h2>
                      <p mix={dialog.description()}>
                        {file.additions} additions, {file.deletions} deletions
                      </p>
                    </div>
                    <Diff lines={file.diff} />
                    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sheet.close()]}>
                      <XIcon label="Close" />
                    </button>
                  </dialog>
                </dialog.Context>
              ))}
            </div>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

const reasoning =
  'I should check which package managers are installed before I scaffold anything. Node comes first, since every other tool needs it, then pnpm, which the workspace file asks for.'

/** A whole turn on three levels: the turn, a summary, and the rows. Text between steps sits between two lists. */
export const TraceTurn = clientEntry(import.meta.url, function TraceTurn() {
  return () => (
    <collapsible.Context defaultOpen>
      <div mix={widthStyles}>
        <button mix={[trace.trigger(), collapsible.trigger()]}>
          <span mix={trace.line({ status: 'error' })}>
            <span mix={trace.title()}>Worked for 2m 4s, 1 command failed</span>
            <span mix={trace.status()}>{traceStatusWords('error')}</span>
          </span>
        </button>
        <div mix={[trace.content(), turnStyles, collapsible.panel()]}>
          <div mix={trace()}>
            <collapsible.Context>
              <div>
                <button mix={[trace.trigger(), collapsible.trigger()]}>
                  <span mix={trace.line()}>
                    <span mix={trace.icon()}>
                      <BrainIcon />
                    </span>
                    <span mix={trace.title()}>Thought</span>
                    <span mix={trace.description()}>12s</span>
                  </span>
                </button>
                <div mix={[trace.content(), preWrapStyles, collapsible.panel()]}>{reasoning}</div>
              </div>
            </collapsible.Context>
            <collapsible.Context defaultOpen>
              <div>
                <button mix={[trace.trigger(), collapsible.trigger()]}>
                  <span mix={trace.line({ status: 'error' })}>
                    <span mix={trace.icon()}>
                      <TerminalIcon />
                    </span>
                    <span mix={trace.title()}>Ran 2 commands, 1 failed</span>
                    <span mix={trace.status()}>{traceStatusWords('error')}</span>
                  </span>
                </button>
                <div mix={[trace.content(), collapsible.panel()]}>
                  <div mix={trace()}>
                    <span mix={trace.line()}>
                      <span mix={trace.icon()}>
                        <TerminalIcon />
                      </span>
                      <span mix={trace.title()}>Ran node --version</span>
                    </span>
                    <collapsible.Context>
                      <div>
                        <button mix={[trace.trigger(), collapsible.trigger()]}>
                          <span mix={trace.line({ status: 'error' })}>
                            <span mix={trace.icon()}>
                              <TerminalIcon />
                            </span>
                            <span mix={trace.title()}>Failed to run pnpm --version</span>
                            <span mix={trace.status()}>{traceStatusWords('error')}</span>
                          </span>
                        </button>
                        <div mix={[trace.content(), collapsible.panel()]}>
                          <Output failed>command not found: pnpm</Output>
                        </div>
                      </div>
                    </collapsible.Context>
                  </div>
                </div>
              </div>
            </collapsible.Context>
          </div>
          <p>Node is installed and pnpm is not. Reading the docs config.</p>
          <div mix={trace()}>
            <a href="#example-turn">
              <span mix={trace.line()}>
                <span mix={trace.icon()}>
                  <FileTextIcon />
                </span>
                <span mix={trace.title()}>Read apps/v4/lib/docs.ts</span>
                <OnwardIcon />
              </span>
            </a>
          </div>
        </div>
      </div>
    </collapsible.Context>
  )
})

/**
 * Plays timed steps, the way a streamed response arrives, and renders after
 * each. Starting again or leaving the page stops the steps still waiting.
 */
function createPlayer(handle: Handle) {
  let run: AbortController | undefined
  handle.signal.addEventListener('abort', () => run?.abort())

  return {
    play(steps: Array<[delay: number, apply: () => void]>) {
      run?.abort()
      let controller = new AbortController()
      run = controller
      let at = 0
      let timers = steps.map(([delay, apply]) => {
        at += delay
        return setTimeout(() => {
          apply()
          void handle.update()
        }, at)
      })
      controller.signal.addEventListener('abort', () => timers.forEach(clearTimeout))
    },
    stop() {
      run?.abort()
    },
  }
}

/**
 * Calls back for the row's own change only, which its trigger or its panel
 * announces: a nested row's change bubbles through the row too.
 */
function onOwnChange(handler: (open: boolean) => void) {
  return onCollapsibleChange((event) => {
    if ((event.target as Node).parentNode === event.currentTarget) handler(event.open)
  })
}

/**
 * Reasoning: a line until the first words arrive, then a row that opens
 * while it streams. Once the reader opens or closes it, their choice wins.
 */
function ThinkingRow(handle: Handle<{ text: string; running: boolean; title?: string; statusIcons?: boolean }>) {
  let open: boolean | undefined
  let running = false

  return () => {
    let { text, title = 'Thought', statusIcons } = handle.props
    // A new run starts with the row following the stream again.
    if (handle.props.running && !running) open = undefined
    running = handle.props.running

    let line = (
      <span mix={trace.line({ status: running ? 'running' : undefined })}>
        <span mix={trace.icon()}>
          {statusIcons ? <StatusIcon status={running ? 'running' : undefined} /> : <BrainIcon />}
        </span>
        <span mix={trace.title()}>{running ? 'Thinking' : title}</span>
        <span mix={trace.status()}>{traceStatusWords(running ? 'running' : undefined)}</span>
      </span>
    )
    if (!text) return line

    return (
      <collapsible.Context open={open ?? running}>
        <div
          mix={onOwnChange((next) => {
            open = next
            void handle.update()
          })}
        >
          <button mix={[trace.trigger(), collapsible.trigger()]}>{line}</button>
          <div mix={[trace.content(), preWrapStyles, collapsible.panel()]}>{text}</div>
        </div>
      </collapsible.Context>
    )
  }
}

interface Command {
  command: string
  output?: string
  error?: string
}

type CommandState = 'running' | 'done'

/** A spinner while a step runs, then a check, or an alert when it failed. */
function StatusIcon(handle: Handle<{ status?: TraceStatus }>) {
  return () =>
    handle.props.status === 'running' ? (
      <Spinner decorative />
    ) : handle.props.status === 'error' ? (
      <CircleAlertIcon />
    ) : (
      <CircleCheckIcon />
    )
}

/**
 * A command: a row from the start, so its line stays in place and an
 * announcing list reads the change from running to done or failed. A
 * reader may open it while it runs, and it stays as they left it once the
 * result arrives. With openWhenDone, it opens each time it finishes, unless
 * the reader chose otherwise during that run.
 */
function CommandRow(
  handle: Handle<{
    command: Command
    state: CommandState
    openWhenDone?: boolean
    statusIcons?: boolean
    outputOnly?: boolean
  }>,
) {
  let open: boolean | undefined
  let lastState: CommandState | undefined

  return () => {
    let { command, state, openWhenDone, statusIcons, outputOnly } = handle.props
    if (state === 'running' && lastState !== 'running') open = undefined
    lastState = state
    let failed = state === 'done' && command.error !== undefined
    let status: TraceStatus | undefined = state === 'running' ? 'running' : failed ? 'error' : undefined
    let title = state === 'running' ? 'Running' : failed ? 'Failed to run' : 'Ran'
    let result = command.error ?? command.output ?? ''
    let output = state === 'running' ? `$ ${command.command}` : outputOnly ? result : `$ ${command.command}\n${result}`

    return (
      <collapsible.Context open={open ?? (openWhenDone === true && state === 'done')}>
        <div
          mix={onOwnChange((next) => {
            open = next
            void handle.update()
          })}
        >
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status })}>
              <span mix={trace.icon()}>{statusIcons ? <StatusIcon status={status} /> : <TerminalIcon />}</span>
              <span mix={trace.title()}>
                {title} {command.command}
              </span>
              <span mix={trace.status()}>{traceStatusWords(status)}</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <Output failed={failed}>{output}</Output>
          </div>
        </div>
      </collapsible.Context>
    )
  }
}

function Question(handle: Handle<{ children: string }>) {
  return () => (
    <div mix={message({ from: 'user' })}>
      <div mix={message.content()}>
        <div mix={bubble({ align: 'end', variant: 'muted' })}>
          <div mix={bubble.content()}>{handle.props.children}</div>
        </div>
      </div>
    </div>
  )
}

function Answer(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <div mix={message()}>
      <div mix={[message.content(), answerStyles]}>{handle.props.children}</div>
    </div>
  )
}

function SendButton(handle: Handle<{ busy: boolean; sent: boolean; onSend: () => void; onReset: () => void }>) {
  return () => {
    let { busy, sent, onSend, onReset } = handle.props

    return (
      <button
        disabled={busy}
        mix={[
          button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
          sendStyles,
          on('click', () => (sent ? onReset() : onSend())),
        ]}
      >
        {sent ? 'Reset' : 'Send message'}
      </button>
    )
  }
}

const thinkingQuestion = 'Why is the checkout deploy so slow?'
const thinkingText =
  'The build log shows install and compile finish in under a minute. Image optimization takes almost four, and it reruns on every deploy because the cache key includes the commit hash.'
const thinkingAnswer =
  'Image optimization is the bottleneck. Key its cache on the lockfile and the image directory instead of the commit hash.'

/** Streamed reasoning, played from a script: the row opens while it streams and closes when it's done. */
export const TraceThinking = clientEntry(import.meta.url, function TraceThinking(handle: Handle) {
  let player = createPlayer(handle)
  let words = thinkingText.split(' ')
  let phase: 'idle' | 'thinking' | 'answered' = 'idle'
  let shown = 0

  function send() {
    phase = 'thinking'
    shown = 0
    void handle.update()
    player.play([
      [400, () => {}],
      ...words.map((): [number, () => void] => [40, () => void shown++]),
      [400, () => void (phase = 'answered')],
    ])
  }

  function reset() {
    player.stop()
    phase = 'idle'
    void handle.update()
  }

  return () => (
    <div mix={chatStyles}>
      {phase === 'idle' ? null : <Question>{thinkingQuestion}</Question>}
      {phase === 'idle' ? null : (
        <Answer>
          <div mix={trace()}>
            <ThinkingRow text={words.slice(0, shown).join(' ')} running={phase === 'thinking'} />
          </div>
          {phase === 'answered' ? <p>{thinkingAnswer}</p> : null}
        </Answer>
      )}
      <SendButton busy={phase === 'thinking'} sent={phase !== 'idle'} onSend={send} onReset={reset} />
    </div>
  )
})

const toolQuestion = 'Which package managers are installed?'
const toolCommands: Command[] = [
  { command: 'node --version', output: 'v24.18.0' },
  { command: 'npm --version', output: '11.6.2' },
  { command: 'pnpm --version', error: 'command not found: pnpm' },
]
const toolAnswer = 'Node 24 and npm 11 are installed. pnpm is not.'

/**
 * Tool calls, played from a script, in a list that announces each change
 * of status, such as "Ran node --version", to screen readers.
 */
export const TraceToolCalls = clientEntry(import.meta.url, function TraceToolCalls(handle: Handle) {
  let player = createPlayer(handle)
  let started = 0
  let finished = 0
  let answered = false
  let sent = false

  function send() {
    sent = true
    started = finished = 0
    answered = false
    void handle.update()
    player.play([
      ...toolCommands.flatMap((_, index): Array<[number, () => void]> => [
        [300, () => void (started = index + 1)],
        [700, () => void (finished = index + 1)],
      ]),
      [300, () => void (answered = true)],
    ])
  }

  function reset() {
    player.stop()
    sent = false
    started = finished = 0
    void handle.update()
  }

  return () => (
    <div mix={chatStyles}>
      {sent ? <Question>{toolQuestion}</Question> : null}
      {sent ? (
        <Answer>
          <div mix={trace({ announce: true })}>
            {toolCommands.slice(0, started).map((command, index) => (
              <CommandRow key={command.command} command={command} state={index < finished ? 'done' : 'running'} />
            ))}
          </div>
          {answered ? <p>{toolAnswer}</p> : null}
        </Answer>
      ) : null}
      <SendButton busy={sent && !answered} sent={sent} onSend={send} onReset={reset} />
    </div>
  )
})

const demoQuestion = 'Why does pnpm install fail in CI?'
const demoReasoning =
  'CI installs with a frozen lockfile, so the install stops when package.json and pnpm-lock.yaml disagree. I should check what the last commit changed, then reproduce the install.'
const demoCommands: Command[] = [
  { command: 'pnpm --version', output: '10.18.0' },
  {
    command: 'git diff --stat HEAD~1 -- package.json pnpm-lock.yaml',
    output: ' package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)',
  },
  {
    command: 'pnpm install --frozen-lockfile',
    error:
      'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json',
  },
]
const demoSources = [
  { title: 'pnpm install | example.com', href: 'https://example.com/cli/install#frozen-lockfile' },
  { title: 'Continuous integration | example.com', href: 'https://example.com/continuous-integration' },
]
const demoAnswer =
  'The last commit bumped a version in package.json without updating pnpm-lock.yaml, so the frozen install fails. Run pnpm install locally and commit the lockfile.'

/**
 * A whole answer, as the reference shows it: the finished turn first, with
 * the second command's output open, and Replay to play it again from a
 * script: reasoning, three commands, one of which fails, and the sources it
 * used. The list announces each change while it plays.
 */
export const TraceDemo = clientEntry(import.meta.url, function TraceDemo(handle: Handle) {
  let player = createPlayer(handle)
  let words = demoReasoning.split(' ')
  let shown = words.length
  let thinking = false
  let started = demoCommands.length
  let finished = demoCommands.length
  let answered = true
  let run = 0

  function replay() {
    thinking = true
    shown = started = finished = 0
    answered = false
    run++
    void handle.update()
    player.play([
      [400, () => {}],
      ...words.map((): [number, () => void] => [30, () => void shown++]),
      [300, () => void (thinking = false)],
      ...demoCommands.flatMap((_, index): Array<[number, () => void]> => [
        [200, () => void (started = index + 1)],
        [700, () => void (finished = index + 1)],
      ]),
      [500, () => void (answered = true)],
    ])
  }

  return () => (
    <div mix={chatStyles}>
      <Question>{demoQuestion}</Question>
      <Answer>
        <div key={run} mix={trace({ announce: true })}>
          <ThinkingRow text={words.slice(0, shown).join(' ')} running={thinking} title="Thought for 5s" statusIcons />
          {demoCommands.slice(0, started).map((command, index) => (
            <CommandRow
              key={command.command}
              command={command}
              state={index < finished ? 'done' : 'running'}
              openWhenDone={index === 1}
              statusIcons
              outputOnly
            />
          ))}
          {answered ? (
            <collapsible.Context>
              <div>
                <button mix={[trace.trigger(), collapsible.trigger()]}>
                  <span mix={trace.line()}>
                    <span mix={trace.icon()}>
                      <GlobeIcon />
                    </span>
                    <span mix={trace.title()}>Used {demoSources.length} sources</span>
                  </span>
                </button>
                <div mix={[trace.content(), collapsible.panel()]}>
                  <div mix={trace()}>
                    {demoSources.map((source) => (
                      <SourceLink key={source.href} href={source.href} title={source.title} />
                    ))}
                  </div>
                </div>
              </div>
            </collapsible.Context>
          ) : null}
        </div>
        {answered ? <p>{demoAnswer}</p> : null}
      </Answer>
      <button
        disabled={!answered}
        mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), sendStyles, on('click', replay)]}
      >
        Replay
      </button>
    </div>
  )
})
