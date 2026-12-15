// The Tool, Confirmation and Stack Trace examples on one synthetic page, with
// both themes side by side and right-to-left text. It is a test fixture for
// browser tests and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { confirmation, ConfirmationDemo, ConfirmationStates } from '../../../registry/examples/confirmation.tsx'
import {
  stackTrace,
  StackTraceDemo,
  StackTraceFrames,
  StackTraceIcon,
} from '../../../registry/examples/stack-trace.tsx'
import { tool, ToolDemo, ToolIcon, ToolInputOutput, ToolLine, ToolStates } from '../../../registry/examples/tool.tsx'
import { DecisionLog, StackTraceLong } from './islands.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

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
        <ToolStates />
        <ConfirmationStates />
        <StackTraceFrames />
      </div>
    )
  }
}

/** Rows and a question the page renders outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <div mix={serverOnlyStyles}>
      <div mix={trace()}>
        <ToolLine part={{ state: 'input-available', action: 'bun run build' }} streaming />
        <collapsible.Context defaultOpen>
          <div mix={trace()}>
            <button data-server-done mix={[tool.trigger({ state: 'output-available' }), collapsible.trigger()]}>
              <ToolLine part={{ state: 'output-available', action: 'node --version' }} />
            </button>
            <div mix={[tool.content(), collapsible.panel()]}>
              <div mix={tool.code()}>
                <CodeBlockContent wrap mix={tool.text()}>
                  v24.18.0
                </CodeBlockContent>
              </div>
            </div>
          </div>
        </collapsible.Context>
        <collapsible.Context>
          <div mix={trace()}>
            <button data-server-failed mix={[tool.trigger({ state: 'output-error' }), collapsible.trigger()]}>
              search_web
            </button>
            <div mix={[tool.content(), collapsible.panel()]}>
              <div mix={tool.code({ failed: true })}>
                <CodeBlockContent wrap mix={tool.text()}>
                  rate limited
                </CodeBlockContent>
              </div>
            </div>
          </div>
        </collapsible.Context>
        <collapsible.Context>
          <div>
            <button mix={[stackTrace.trigger(), collapsible.trigger()]}>
              <span mix={trace.line({ status: 'error' })}>
                <span mix={trace.icon()}>
                  <StackTraceIcon />
                </span>
                <span mix={trace.title()}>Failed: TypeError: total is undefined</span>
              </span>
            </button>
            <ol mix={collapsible.panel()}>
              <li>formatInvoice in app/lib/billing.ts:42</li>
            </ol>
          </div>
        </collapsible.Context>
      </div>
      <div aria-label="Run rm -rf dist?" mix={[item({ variant: 'outline', size: 'sm' }), confirmation()]}>
        <div mix={item.media({ variant: 'icon' })}>
          <ToolIcon />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Run rm -rf dist?</div>
        </div>
        <div mix={item.actions()}>
          <button mix={[button({ variant: 'outline', size: 'sm' }), confirmation.deny()]}>Deny</button>
          <button mix={[button({ size: 'sm' }), confirmation.approve()]}>Approve</button>
        </div>
      </div>
    </div>
  )
}

const serverOnlyStyles = css({ display: 'grid', gap: space(4), width: '100%', maxWidth: '24rem' })

export function ToolExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Tool, Confirmation and Stack Trace examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Tool, Confirmation and Stack Trace</h1>
          <p>Every example from registry/examples, rendered on the server and hydrated where it handles events.</p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section id="tool" title="Tool" description="A tool call as a row, from its input to its result.">
          <div mix={gridStyles}>
            <Example title="Tool states" description="Done, failed, denied, running, waiting for approval and waiting.">
              <ToolStates />
            </Example>
            <Example title="Input and output">
              <ToolInputOutput />
            </Example>
            <Example title="Tool demo">
              <ToolDemo />
            </Example>
          </div>
        </Section>

        <Section
          id="confirmation"
          title="Confirmation"
          description="A question before a tool runs. Each approval takes one decision."
        >
          <div mix={gridStyles}>
            <Example title="Confirmation states" description="Waiting, approved and denied.">
              <ConfirmationStates />
            </Example>
            <Example title="Decision log" description="Its owner lists every decision it receives.">
              <DecisionLog />
            </Example>
            <Example title="Confirmation demo">
              <ConfirmationDemo />
            </Example>
          </div>
        </Section>

        <Section id="stack-trace" title="Stack Trace" description="A failed call that opens its frames.">
          <div mix={gridStyles}>
            <Example title="Frames" description="Your frames link to their file; the framework frames fold away.">
              <StackTraceFrames />
            </Example>
            <Example title="Long content" description="A long message, long names and long paths wrap.">
              <StackTraceLong />
            </Example>
            <Example title="Stack Trace demo">
              <StackTraceDemo />
            </Example>
            <Example
              title="Server only"
              description="Rendered by the page, outside any client entry, so it shows its first state and stays put."
            >
              <ServerOnly />
            </Example>
          </div>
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
          description="In right-to-left text, rows start on the right and the chevrons mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="حالات">
              <ToolStates />
            </Example>
            <Example title="تأكيد">
              <ConfirmationStates />
            </Example>
            <Example title="إطارات">
              <StackTraceFrames />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}
