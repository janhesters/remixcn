// The Sources, Inline Citation and File Tree examples on one synthetic page,
// with both themes side by side and right-to-left text. It is a test
// fixture for browser tests and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { FileTreeExample, FileTreeItems, fileTree } from '../../../registry/examples/file-tree.tsx'
import { InlineCitationExample, inlineCitation } from '../../../registry/examples/inline-citation.tsx'
import { SourcesDemo, SourcesExample, sources } from '../../../registry/examples/sources.tsx'
import { collapsible } from '../../../registry/ui/collapsible.tsx'
import { hoverCard } from '../../../registry/ui/hover-card.tsx'
import {
  ButtonCitation,
  ChangingFileTree,
  ControlledFileTree,
  OpenCitation,
  RightToLeft,
  UnsafeSources,
} from './islands.tsx'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const shrinkingColumn = 'minmax(0, 1fr)'

const pageStyles = css({
  maxWidth: '72rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(12),
  '@media (max-width: 40rem)': { padding: space(4), gap: space(10) },
})
const headerStyles = css({
  display: 'grid',
  gap: space(2),
  '& p': { margin: 0, maxWidth: '40rem', overflowWrap: 'anywhere' },
})
const titleStyles = css({
  margin: 0,
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  overflowWrap: 'anywhere',
})
const sectionStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, gap: space(6) })
const sectionTitleStyles = css({
  margin: 0,
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
  fontWeight: 600,
  overflowWrap: 'anywhere',
})
const gridStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 22rem), 1fr))',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  alignContent: 'start',
  gap: space(3),
  margin: 0,
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': {
    margin: 0,
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--text-base--line-height)',
    fontWeight: 600,
    overflowWrap: 'anywhere',
  },
})
const wideStyles = css({ gridColumn: '1 / -1' })
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const themesStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))',
})
const themePanelStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(6),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
  '@media (max-width: 40rem)': { padding: space(4) },
})

function Section(handle: Handle<{ id: string; title: string; description: string; children?: RemixNode }>) {
  return () => {
    let { id, title, description, children } = handle.props

    return (
      <section aria-labelledby={id} mix={sectionStyles}>
        <h2 id={id} mix={sectionTitleStyles}>
          {title}
        </h2>
        <p mix={mutedStyles}>{description}</p>
        {children}
      </section>
    )
  }
}

function Example(handle: Handle<{ title: string; description?: string; wide?: boolean; children?: RemixNode }>) {
  return () => {
    let { title, description, wide, children } = handle.props

    return (
      <figure mix={[exampleStyles, wide ? wideStyles : null]} data-example={title}>
        <h3>{title}</h3>
        {description ? <p mix={mutedStyles}>{description}</p> : null}
        {children}
      </figure>
    )
  }
}

function Document(handle: Handle<{ title: string; stylesheets: string[]; script: ScriptEntry; children?: RemixNode }>) {
  return () => {
    let { title, stylesheets, script, children } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <title>{title}</title>
          <ImportMap value={script.importMap} />
          {script.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          <script type="module" src={script.href}></script>
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
  return () => {
    let { theme } = handle.props

    return (
      <div data-theme={theme} data-panel={theme} mix={themePanelStyles}>
        <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
        <SourcesExample />
        <InlineCitationExample />
        <FileTreeExample />
      </div>
    )
  }
}

const serverFiles = [
  {
    type: 'folder' as const,
    name: 'app',
    path: 'app',
    children: [{ type: 'file' as const, name: 'page.tsx', path: 'app/page.tsx' }],
  },
]

/** The patterns as the page renders them, outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <div data-server-only mix={serverStyles}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[sources.trigger({ count: 1 }), collapsible.trigger()]}>Used 1 source</button>
          <ul mix={[sources.content(), collapsible.panel()]}>
            <li>
              <a href="https://docs.example.com/install" mix={sources.source()}>
                Install the starter
              </a>
            </li>
          </ul>
        </div>
      </collapsible.Context>
      <collapsible.Context>
        <div>
          <button mix={[sources.trigger({ count: 1 }), collapsible.trigger()]}>Used 1 more source</button>
          <ul mix={[sources.content(), collapsible.panel()]}>
            <li>
              <a href="https://docs.example.com/closed" mix={sources.source()}>
                Kept in the page
              </a>
            </li>
          </ul>
        </div>
      </collapsible.Context>
      <p mix={textStyles}>
        The server streams a page in parts.{' '}
        <hoverCard.Context>
          <a
            href="https://docs.example.com/guides/streaming"
            target="_blank"
            rel="noreferrer"
            mix={[inlineCitation.trigger(), hoverCard.trigger()]}
          >
            docs.example.com
          </a>
          <span mix={[inlineCitation.card(), hoverCard.content()]}>
            <span mix={inlineCitation.source()}>
              <span mix={inlineCitation.title()}>Streaming responses</span>
            </span>
          </span>
        </hoverCard.Context>
      </p>
      <fileTree.Context id="server-tree" defaultExpanded={['app']} defaultSelected="app/page.tsx">
        <ul aria-label="Server files" mix={fileTree.root()}>
          <FileTreeItems nodes={serverFiles} />
        </ul>
      </fileTree.Context>
    </div>
  )
}

const serverStyles = css({ display: 'grid', gap: space(4), maxWidth: '24rem' })
const textStyles = css({ margin: 0, fontSize: 'var(--text-sm)', lineHeight: 1.625 })

export function ReferencesExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Sources, Inline Citation and File Tree examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Sources, Inline Citation and File Tree</h1>
          <p>Every example from registry/examples, rendered on the server and hydrated where it handles events.</p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section id="sources" title="Sources" description="The links an agent used for a reply, in a row that opens.">
          <div mix={gridStyles}>
            <Example title="Sources" description="A repeat shows once; a source without a title shows its host.">
              <SourcesExample />
            </Example>
            <Example title="Sources demo" description="Played from a script: the text, then one source at a time.">
              <SourcesDemo />
            </Example>
            <Example title="Unsafe URLs" description="Only http and https become links; markup stays text.">
              <UnsafeSources />
            </Example>
          </div>
        </Section>

        <Section
          id="citations"
          title="Inline Citation"
          description="A chip in the sentence opens a card on hover, keyboard focus or a tap."
        >
          <div mix={gridStyles}>
            <Example title="Inline citation">
              <InlineCitationExample />
            </Example>
            <Example title="Open card" description="Starts open once its script runs.">
              <OpenCitation />
            </Example>
            <Example title="Chip without a link" description="A URL that isn't http or https: the chip is a button.">
              <ButtonCitation />
            </Example>
          </div>
        </Section>

        <Section
          id="file-tree"
          title="File Tree"
          description="Folders open and close; files select. One tab stop, with arrow keys inside."
        >
          <div mix={gridStyles}>
            <Example title="File tree">
              <FileTreeExample />
            </Example>
            <Example title="Changing entries" description="The button reorders and adds entries; state follows paths.">
              <ChangingFileTree />
            </Example>
            <Example
              title="Controlled"
              description="The owner keeps the open folders and the selection, which it clears with null; a file has an action."
            >
              <ControlledFileTree />
            </Example>
          </div>
        </Section>

        <Section
          id="server-only"
          title="Server only"
          description="Rendered by the page, outside any client entry, so they show their first state and stay put."
        >
          <ServerOnly />
        </Section>

        <Section id="themes" title="Themes" description="data-theme overrides the system preference inside it.">
          <div mix={themesStyles}>
            <ThemePanel theme="light" />
            <ThemePanel theme="dark" />
          </div>
        </Section>

        <Section
          id="direction"
          title="Direction"
          description="In right-to-left text, rows start on the right, the chevrons mirror, and Left and Right swap."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="شجرة الملفات والمصادر">
              <RightToLeft />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}
