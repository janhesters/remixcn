// The Chain of Thought, Reasoning and Plan examples on one synthetic page,
// with both themes side by side and right-to-left text. It is a test
// fixture for browser tests and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import {
  chainOfThought,
  ChainOfThoughtCollapsed,
  ChainOfThoughtDemo,
  ChainOfThoughtEmpty,
  ChainOfThoughtFailed,
  ChainOfThoughtFinished,
  ChainOfThoughtInProgress,
} from '../../../registry/examples/chain-of-thought.tsx'
import {
  PlanCollapsed,
  PlanDemo,
  PlanEmpty,
  PlanFinished,
  PlanIcon,
  PlanInProgress,
  PlanStepIcon,
  PlanWithActions,
  plan,
  planStepWords,
} from '../../../registry/examples/plan.tsx'
import {
  reasoning,
  ReasoningCollapsed,
  ReasoningDemo,
  ReasoningEmpty,
  ReasoningFinished,
  ReasoningInProgress,
  ReasoningLine,
} from '../../../registry/examples/reasoning.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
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

function Example(handle: Handle<{ title: string; description?: string; children?: RemixNode }>) {
  return () => {
    let { title, description, children } = handle.props

    return (
      <figure mix={exampleStyles} data-example={title}>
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
        <ChainOfThoughtFailed />
        <ReasoningFinished />
        <PlanInProgress />
      </div>
    )
  }
}

/** Patterns the page renders outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <div mix={trace()}>
      <collapsible.Context defaultOpen>
        <div mix={chainOfThought()}>
          <button mix={[chainOfThought.header(), collapsible.trigger()]}>Researched in 2 steps</button>
          <ol mix={[chainOfThought.content(), collapsible.panel()]}>
            <li mix={chainOfThought.step({ status: 'done' })}>
              <span mix={trace.line()}>
                <span mix={trace.title()}>Read the build log for dpl_8Kx2</span>
              </span>
            </li>
            <li mix={chainOfThought.step({ status: 'done' })}>
              <collapsible.Context>
                <button mix={[trace.trigger(), collapsible.trigger()]}>Searched the code for cacheKey</button>
                <div mix={[trace.content(), collapsible.panel()]}>app.config.ts</div>
              </collapsible.Context>
            </li>
          </ol>
        </div>
      </collapsible.Context>
      <collapsible.Context>
        <div mix={reasoning()}>
          <button mix={[reasoning.trigger({ seconds: 4 }), collapsible.trigger()]}>
            <ReasoningLine seconds={4} />
          </button>
          <div mix={[reasoning.content(), collapsible.panel()]}>The cache key includes the commit hash.</div>
        </div>
      </collapsible.Context>
      <collapsible.Context defaultOpen>
        <div mix={plan()}>
          <button mix={[plan.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <PlanIcon />
              </span>
              <span mix={trace.title()}>Plan: key the image cache</span>
              <span mix={trace.description()}>1 of 2 done</span>
            </span>
          </button>
          <ol mix={[plan.content(), collapsible.panel()]}>
            <li mix={plan.step({ status: 'done' })}>
              <span mix={trace.icon()}>
                <PlanStepIcon status="done" />
              </span>
              <span mix={trace.title()}>Read the cache key</span>
            </li>
            <li mix={plan.step({ status: 'pending' })}>
              <span mix={trace.icon()}>
                <PlanStepIcon status="pending" />
              </span>
              <span mix={trace.title()}>Key it on the image directory</span>
              <span mix={trace.status()}>{planStepWords({ status: 'pending' })}</span>
            </li>
          </ol>
        </div>
      </collapsible.Context>
    </div>
  )
}

export function ThinkingExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Chain of Thought, Reasoning and Plan examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Chain of Thought, Reasoning and Plan</h1>
          <p>Every example from the three patterns, rendered on the server and hydrated where it handles events.</p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section
          id="chain-of-thought"
          title="Chain of Thought"
          description="A summary that opens into the steps an agent took."
        >
          <div mix={gridStyles}>
            <Example title="Chain of thought: finished" description="Open, with every kind of step.">
              <ChainOfThoughtFinished />
            </Example>
            <Example title="Chain of thought: collapsed">
              <ChainOfThoughtCollapsed />
            </Example>
            <Example title="Chain of thought: in progress" description="Open while the steps run.">
              <ChainOfThoughtInProgress />
            </Example>
            <Example title="Chain of thought: failed">
              <ChainOfThoughtFailed />
            </Example>
            <Example title="Chain of thought: empty" description="Started, with no steps yet.">
              <ChainOfThoughtEmpty />
            </Example>
            <Example title="Chain of thought: demo" description="Played from a script.">
              <ChainOfThoughtDemo />
            </Example>
          </div>
        </Section>

        <Section id="reasoning" title="Reasoning" description="The model's thinking, open while it streams.">
          <div mix={gridStyles}>
            <Example title="Reasoning: finished">
              <ReasoningFinished />
            </Example>
            <Example title="Reasoning: collapsed">
              <ReasoningCollapsed />
            </Example>
            <Example title="Reasoning: in progress">
              <ReasoningInProgress />
            </Example>
            <Example title="Reasoning: empty" description="Thinking, with no text yet.">
              <ReasoningEmpty />
            </Example>
            <Example title="Reasoning: demo" description="Played from a script.">
              <ReasoningDemo />
            </Example>
          </div>
        </Section>

        <Section id="plan" title="Plan" description="The steps an agent plans to take, and how far it got.">
          <div mix={gridStyles}>
            <Example title="Plan: in progress">
              <PlanInProgress />
            </Example>
            <Example title="Plan: finished" description="With a description above the steps.">
              <PlanFinished />
            </Example>
            <Example title="Plan: collapsed">
              <PlanCollapsed />
            </Example>
            <Example title="Plan: empty" description="Streaming, with no steps yet.">
              <PlanEmpty />
            </Example>
            <Example title="Plan: with actions">
              <PlanWithActions />
            </Example>
            <Example title="Plan: demo" description="Played from a script.">
              <PlanDemo />
            </Example>
          </div>
        </Section>

        <Section
          id="server-only"
          title="Server only"
          description="Rendered by the page, outside any client entry, so each shows its first state and stays put."
        >
          <div mix={gridStyles}>
            <Example title="Server only">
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
          description="In right-to-left text, lines start on the right, and the chevrons and arrows mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="سلسلة التفكير">
              <ChainOfThoughtFinished />
            </Example>
            <Example title="الاستدلال">
              <ReasoningFinished />
            </Example>
            <Example title="الخطة">
              <PlanInProgress />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}
