// The Terminal and Test Results examples on one synthetic page, with both
// themes side by side, right-to-left text, and rows the page renders outside
// any client entry. It is a test fixture for browser tests and UI reviews,
// not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import {
  TerminalDemo,
  TerminalError,
  TerminalIcon,
  TerminalStates,
  terminal,
} from '../../../registry/examples/terminal.tsx'
import {
  FileCodeIcon,
  FlaskConicalIcon,
  TestResultsDemo,
  TestResultsStates,
  TestResultsSuites,
  testResults,
} from '../../../registry/examples/test-results.tsx'
import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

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
        <TerminalError />
        <TestResultsSuites />
      </div>
    )
  }
}

/** Rows the page renders outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <div mix={trace()}>
      <collapsible.Context defaultOpen>
        <button mix={[terminal.trigger({ running: true }), collapsible.trigger()]}>
          <span mix={trace.icon()}>
            <TerminalIcon />
          </span>
          <span mix={trace.title()}>Running pnpm build</span>
          <span mix={trace.status()}>{traceStatusWords('running')}</span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <div mix={codeBlock({ size: 'sm' })}>
            <CodeBlockContent wrap mix={terminal.output({ running: true })}>
              {'> acme-invoices@0.1.0 build\n> node build.ts'}
            </CodeBlockContent>
          </div>
        </div>
      </collapsible.Context>
      <collapsible.Context>
        <button mix={[terminal.trigger({ exitCode: 1 }), collapsible.trigger()]}>
          <span mix={trace.icon()}>
            <TerminalIcon />
          </span>
          <span mix={trace.title()}>pnpm lint exited with code 1</span>
          <span mix={trace.status()}>{traceStatusWords('error')}</span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <div mix={codeBlock({ size: 'sm' })}>
            <CodeBlockContent wrap mix={terminal.output()}>
              Found 0 warnings and 2 errors.
            </CodeBlockContent>
          </div>
        </div>
      </collapsible.Context>
      <collapsible.Context defaultOpen>
        <button mix={[testResults.summary({ state: 'failed' }), collapsible.trigger()]}>
          <span mix={trace.icon()}>
            <FlaskConicalIcon />
          </span>
          <span mix={trace.title()}>Ran 2 tests, 1 failed</span>
        </button>
        <div mix={[trace.content(), collapsible.panel()]}>
          <div mix={trace()}>
            <collapsible.Context defaultOpen>
              <button mix={[testResults.suite({ failed: 1 }), collapsible.trigger()]}>
                <span mix={trace.icon()}>
                  <FileCodeIcon />
                </span>
                <span mix={trace.title()}>tax.test.ts, 2 tests, 1 failed</span>
              </button>
              <div mix={[trace.content(), collapsible.panel()]}>
                <div mix={trace()}>
                  <span mix={testResults.case({ status: 'passed' })}>
                    <span mix={trace.icon()}>
                      <CheckIcon />
                    </span>
                    <span mix={trace.title()}>rounds to the cent</span>
                  </span>
                  <collapsible.Context defaultOpen>
                    <button mix={[trace.trigger(), collapsible.trigger()]}>
                      <span mix={testResults.case({ status: 'failed' })}>
                        <span mix={trace.icon()}>
                          <XIcon />
                        </span>
                        <span mix={trace.title()}>applies the reduced rate</span>
                        <span mix={trace.status()}>{traceStatusWords('error')}</span>
                      </span>
                    </button>
                    <div mix={[trace.content(), collapsible.panel()]}>
                      <div mix={codeBlock({ size: 'sm' })}>
                        <CodeBlockContent wrap mix={testResults.error()}>
                          Expected 2.60, received 2.6
                        </CodeBlockContent>
                      </div>
                    </div>
                  </collapsible.Context>
                </div>
              </div>
            </collapsible.Context>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
}

export function TerminalExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Terminal and Test Results examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Terminal and Test Results</h1>
          <p>
            Every example from registry/examples/terminal.tsx and test-results.tsx, rendered on the server and hydrated.
          </p>
          <p mix={mutedStyles}>
            A synthetic test fixture with invented commands, output and tests, not the public site.
          </p>
        </header>

        <Section
          id="terminal"
          title="Terminal"
          description="A command as a row: its title says what ran and how it ended, and its output follows new lines."
        >
          <div mix={gridStyles}>
            <Example title="Terminal demo" description="Replay streams the output line by line.">
              <TerminalDemo />
            </Example>
            <Example title="Exit code" description="A command that exits with code 1 starts open.">
              <TerminalError />
            </Example>
            <Example title="Terminal states" description="Running, no output, not found and an exit code.">
              <TerminalStates />
            </Example>
          </div>
        </Section>

        <Section
          id="test-results"
          title="Test Results"
          description="A test run as a row that counts its tests, with a row per suite and each failure's error."
        >
          <div mix={gridStyles}>
            <Example title="Test results demo" description="Replay runs the tests again.">
              <TestResultsDemo />
            </Example>
            <Example title="Suites" description="The run and the suites with a failure start open.">
              <TestResultsSuites />
            </Example>
            <Example title="Test results states" description="Passed, running, no tests found and couldn't run.">
              <TestResultsStates />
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
          description="In right-to-left text, lines start on the right and chevrons mirror. Output always reads left to right."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="رمز الخروج">
              <TerminalError />
            </Example>
            <Example title="مجموعات">
              <TestResultsSuites />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}
