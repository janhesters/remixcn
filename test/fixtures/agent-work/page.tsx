// The Task, Queue and Subagent examples on one synthetic page, with both
// themes side by side, right-to-left text, and the patterns rendered outside
// any client entry. It is a test fixture for browser tests and UI reviews,
// not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { QueueDemo, QueueExample, QueueSections, queue } from '../../../registry/examples/queue.tsx'
import {
  subagent,
  SubagentDemo,
  SubagentDetails,
  SubagentExample,
  SubagentItems,
} from '../../../registry/examples/subagent.tsx'
import type { SubagentRun } from '../../../registry/examples/subagent.tsx'
import { task, TaskDemo, TaskExample, TaskItems, TaskLine } from '../../../registry/examples/task.tsx'
import type { TaskData } from '../../../registry/examples/task.tsx'
import { collapsible } from '../../../registry/ui/collapsible.tsx'
import { trace } from '../../../registry/ui/trace.tsx'
import { TranslatedTasks } from './islands.tsx'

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
const fileStyles = css({
  margin: 0,
  padding: space(4),
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  fontFamily: 'var(--font-mono)',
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

const arabicTasks: TaskData[] = [
  {
    id: 'find',
    title: 'تم العثور على ملفات المشروع',
    steps: [
      { id: 'search', title: 'تم البحث عن generateMetadata', status: 'done' },
      { id: 'read', title: 'تمت قراءة app/page.tsx', status: 'done' },
    ],
  },
  {
    id: 'update',
    title: 'جارٍ تحديث بيانات الصفحة',
    steps: [
      { id: 'layout', title: 'تم تعديل app/layout.tsx', status: 'done' },
      { id: 'page', title: 'جارٍ تعديل app/page.tsx', status: 'running' },
    ],
  },
  {
    id: 'image',
    title: 'تحسين صورة المشاركة',
    steps: [{ id: 'resize', title: 'تغيير حجم public/og.png', status: 'cancelled' }],
  },
]

const arabicRuns: SubagentRun[] = [
  {
    type: 'subagent',
    id: 'research',
    title: 'تم تشغيل وكيل البحث',
    status: 'done',
    duration: '48 ث',
    tools: ['runCommand'],
    steps: [
      { type: 'tool', id: 'grep', title: 'تم تشغيل grep -rn cacheKey scripts', status: 'done', output: 'cacheKey' },
      { type: 'tool', id: 'ls', title: 'فشل تشغيل ls public/images', status: 'error' },
    ],
    result: 'مفتاح التخزين المؤقت هو رمز الإيداع.',
  },
]

const serverTasks: TaskData[] = [
  {
    id: 'build',
    title: 'Building the site',
    steps: [
      { id: 'install', title: 'Installed the packages', status: 'done' },
      { id: 'compile', title: 'Compiling the pages', status: 'running' },
    ],
  },
  { id: 'lint', title: 'Linted the sources', steps: [{ id: 'oxlint', title: 'Ran oxlint', status: 'done' }] },
]

const serverRuns: SubagentRun[] = [
  {
    type: 'subagent',
    id: 'review',
    title: 'Running the review agent',
    status: 'running',
    steps: [{ type: 'tool', id: 'diff', title: 'Running git diff --stat', status: 'running' }],
  },
]

/** The files the Task example's link steps read, at the fragments their links name. */
const readFiles = [
  {
    id: 'app-layout',
    name: 'app/layout.tsx',
    text: "export const metadata = { title: 'Acme Widgets' }",
  },
  {
    id: 'app-page',
    name: 'app/page.tsx',
    text: 'export default function Page() {\n  return <h1>Acme Widgets</h1>\n}',
  },
]

function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
  return () => {
    let { theme } = handle.props

    return (
      <div data-theme={theme} data-panel={theme} mix={themePanelStyles}>
        <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
        <TaskExample />
        <QueueExample />
        <SubagentExample />
      </div>
    )
  }
}

/** The patterns as the page renders them, outside any client entry, so no code of theirs runs in the browser. */
function ServerOnly() {
  return () => (
    <>
      <div mix={trace()}>
        <TaskItems tasks={serverTasks} />
        <collapsible.Context>
          <button mix={[task.trigger({ status: 'error' }), collapsible.trigger()]}>Read the build log</button>
          <ul mix={[task.content(), collapsible.panel()]}>
            <li mix={task.step({ status: 'error' })}>
              <TaskLine status="error">Failed to read build.log</TaskLine>
            </li>
          </ul>
        </collapsible.Context>
      </div>
      <div mix={queue()}>
        <QueueSections
          todos={[
            { id: 'a', title: 'Add the sitemap', status: 'in_progress' },
            { id: 'b', title: 'Write the changelog', status: 'completed', description: 'Two fixes and a feature.' },
          ]}
          running
        />
      </div>
      <div mix={trace()}>
        <SubagentItems steps={serverRuns} />
        <collapsible.Context>
          <button mix={[subagent.trigger({ status: 'error' }), collapsible.trigger()]}>Researcher</button>
          <div mix={[subagent.content(), collapsible.panel()]}>
            <p>No such agent.</p>
          </div>
        </collapsible.Context>
      </div>
    </>
  )
}

export function AgentWorkExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document
      title="RemixCN Task, Queue and Subagent examples"
      stylesheets={handle.props.stylesheets}
      script={handle.props.script}
    >
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Task, Queue and Subagent</h1>
          <p>Every example from registry/examples, rendered on the server and hydrated where it handles events.</p>
          <p mix={mutedStyles}>A synthetic test fixture with invented data, not the public site.</p>
        </header>

        <Section id="task" title="Task" description="The steps an agent takes on a piece of work, as it takes them.">
          <div mix={gridStyles}>
            <Example title="Task states" description="Done, failed, cancelled and running. The running task is open.">
              <TaskExample />
            </Example>
            <Example title="Task demo" description="Played from a script. Stop cancels the step that runs.">
              <TaskDemo />
            </Example>
          </div>
        </Section>

        <Section id="queue" title="Queue" description="The agent's todo list: what is left and what is done.">
          <div mix={gridStyles}>
            <Example title="Queue descriptions" description="A todo with a description opens to show it.">
              <QueueExample />
            </Example>
            <Example title="Queue demo" description="Each todo moves to the completed section once it is done.">
              <QueueDemo />
            </Example>
          </div>
        </Section>

        <Section id="subagent" title="Subagent" description="Work handed to another agent, with its calls and result.">
          <div mix={gridStyles}>
            <Example
              title="Subagent states"
              description="Done with its details and a nested run, failed and cancelled."
            >
              <SubagentExample />
            </Example>
            <Example title="Subagent demo" description="Its calls arrive one by one, then its report.">
              <SubagentDemo />
            </Example>
            <Example title="Subagent details" description="One run, each element and its roles written out.">
              <SubagentDetails />
            </Example>
          </div>
        </Section>

        <Section
          id="server"
          title="Server only"
          description="Rendered by the page, outside any client entry, so each shows its first state and stays put."
        >
          <div mix={gridStyles}>
            <Example title="Server only">
              <ServerOnly />
            </Example>
          </div>
        </Section>

        <Section id="files" title="Files" description="The files the Task example's steps link to, on this page.">
          <div mix={gridStyles}>
            {readFiles.map((file) => (
              <Example key={file.id} title={file.name}>
                <pre id={file.id} mix={fileStyles}>
                  {file.text}
                </pre>
              </Example>
            ))}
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
          description="In right-to-left text, lines start on the right and the chevrons mirror."
        >
          <div dir="rtl" lang="ar" mix={gridStyles}>
            <Example title="مهام">
              <TranslatedTasks tasks={arabicTasks} cancelledLabel="أُلغيت" />
            </Example>
            <Example title="وكيل فرعي">
              <SubagentExample runs={arabicRuns} cancelledLabel="أُلغي" />
            </Example>
          </div>
        </Section>
      </main>
    </Document>
  )
}
