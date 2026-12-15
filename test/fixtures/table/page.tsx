// The Table examples and the Data Table recipe on one synthetic page, with
// both themes side by side, right-to-left text, and a table form that sends
// to /echo. The paged, controlled and server tables start on the page
// `?page=` names, so their links work without JavaScript. It is a test fixture for browser tests and
// UI reviews, not the public site. /payments keeps a data table's sort,
// filter and page in the URL, in a frame its links and forms reload.
import { css, Frame } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import {
  DataTableControlled,
  DataTableDemo,
  DataTableInTheUrl,
  DataTableRtl,
  DataTableServer,
  DataTableStates,
} from '../../../registry/examples/data-table.tsx'
import type { DataTableSearchState, Payment } from '../../../registry/examples/data-table.tsx'
import {
  TableDemo,
  TableRtl,
  TableScrolling,
  TableSimple,
  TableWithBadges,
  TableWithActions,
  TableWithFooter,
  TableWithInput,
  TableWithSelect,
} from '../../../registry/examples/table-example.tsx'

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
  gridTemplateColumns: shrinkingColumn,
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
})
const gridStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 20rem), 1fr))',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  alignContent: 'start',
  justifyItems: 'start',
  gap: space(3),
  margin: 0,
  padding: space(5),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '& > h3': { margin: 0, fontSize: 'var(--text-base)', lineHeight: 'var(--text-base--line-height)', fontWeight: 600 },
})
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  // Code such as alignItemWithTrigger={false} has no break of its own.
  overflowWrap: 'anywhere',
})
const themesStyles = css({
  display: 'grid',
  gap: space(6),
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))',
})
const themePanelStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  justifyItems: 'start',
  gap: space(4),
  alignContent: 'start',
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  '& h3': { margin: 0, fontSize: 'var(--text-base)', fontWeight: 600 },
})
const echoListStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, max-content) minmax(0, 1fr)',
  gap: space(2),
  margin: 0,
  '& > div': { display: 'contents' },
  '& dt': { fontWeight: 600, overflowWrap: 'anywhere' },
  '& dd': { margin: 0, overflowWrap: 'anywhere' },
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

function Document(
  handle: Handle<{ title: string; stylesheets: string[]; script?: ScriptEntry; children?: RemixNode }>,
) {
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
          {script ? <ImportMap value={script.importMap} /> : null}
          {script?.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          {script ? <script type="module" src={script.href}></script> : null}
        </head>
        <body>{children}</body>
      </html>
    )
  }
}

const statuses: Payment['status'][] = ['success', 'processing', 'failed', 'pending']

/** 23 invented payments, enough for three pages of ten. */
export const manyPayments: Payment[] = Array.from({ length: 23 }, (_, index) => ({
  id: `pay-${String(index + 1).padStart(3, '0')}`,
  amount: 120 + ((index * 137) % 900),
  status: statuses[index % statuses.length],
  email: `customer${String(index + 1).padStart(2, '0')}@example.com`,
}))

const formStyles = css({ display: 'grid', gridTemplateColumns: shrinkingColumn, justifyItems: 'start', gap: space(3) })
const submitStyles = css({
  minHeight: space(9),
  paddingInline: space(4),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--primary)',
  color: 'var(--primary-foreground)',
  font: 'inherit',
})

function ThemePanel(handle: Handle<{ theme: 'light' | 'dark' }>) {
  return () => {
    let { theme } = handle.props

    return (
      <div data-theme={theme} mix={themePanelStyles} data-panel={theme}>
        <h3>{theme === 'light' ? 'Light' : 'Dark'}</h3>
        <TableWithBadges />
        <DataTableDemo defaultState={{ selected: ['3u1reuv4'], sort: { column: 'amount', direction: 'descending' } }} />
      </div>
    )
  }
}

export function TableExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry; page: number }>) {
  return () => (
    <Document title="RemixCN Table examples" stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={pageStyles}>
        <header mix={headerStyles}>
          <h1 mix={titleStyles}>Table and Data Table</h1>
          <p>
            Every Table example and the Data Table recipe from registry/examples, rendered on the server. The data
            tables hydrate in their own client entries.
          </p>
          <p mix={mutedStyles}>
            A synthetic test fixture with invented data, not the public site. Without JavaScript, the tables and their
            page links still work; sorting, filtering, selecting and the menus wait for the script.
          </p>
        </header>

        <Section id="table" title="Table" description="Native tables: no JavaScript needed.">
          <div mix={gridStyles}>
            <Example title="Demo" description="A caption below the invoices.">
              <TableDemo />
            </Example>
            <Example title="Footer" description="A total in the footer.">
              <TableWithFooter />
            </Example>
            <Example title="Simple">
              <TableSimple />
            </Example>
            <Example title="Badges">
              <TableWithBadges />
            </Example>
            <Example title="Scrolling" description="A wide table scrolls inside its own region.">
              <TableScrolling />
            </Example>
            <Example title="With Actions" description="A menu of actions in each row, bound to the product’s id.">
              <TableWithActions />
            </Example>
            <Example title="Fields" description="A native select and a number field in each row; sends to /echo.">
              <form method="get" action="/echo" mix={formStyles}>
                <TableWithSelect />
                <TableWithInput />
                <button type="submit" mix={submitStyles}>
                  Save
                </button>
              </form>
            </Example>
          </div>
        </Section>

        <Section
          id="data-table"
          title="Data Table"
          description="Sorting, a filter, pages, and selection by row id, in plain TypeScript."
        >
          <Example title="Payments" description="shadcn’s demo: its state is the table’s own.">
            <DataTableDemo />
          </Example>
          <Example
            title="Paged"
            description="23 payments in pages of ten. ?page=N starts it, Controlled and Server on page N."
          >
            <DataTableDemo rows={manyPayments} defaultState={{ page: handle.props.page }} />
          </Example>
          <Example
            title="Controlled"
            description="The example keeps the state, shows it, and removes a payment from its actions or the selected rows the filter shows."
          >
            <DataTableControlled defaultState={{ page: handle.props.page }} />
          </Example>
          <Example
            title="Server results"
            description="A made-up server answers each change after a wait. Filter for “fail” to see an error."
          >
            <DataTableServer rows={manyPayments} defaultState={{ page: handle.props.page }} />
          </Example>
        </Section>

        <Section id="states" title="States" description="Loading, an error, and no rows.">
          <div mix={gridStyles}>
            <Example title="Loading">
              <DataTableStates status="loading" />
            </Example>
            <Example title="Error">
              <DataTableStates status="error" />
            </Example>
            <Example title="Empty">
              <DataTableStates status="ready" />
            </Example>
          </div>
        </Section>

        <Section id="themes" title="Themes" description="data-theme on an ancestor reaches every part.">
          <div mix={themesStyles}>
            <ThemePanel theme="light" />
            <ThemePanel theme="dark" />
          </div>
        </Section>

        <Section id="direction" title="Direction" description="In right-to-left text, the columns and arrows mirror.">
          <div mix={gridStyles}>
            <Example title="الفواتير">
              <TableRtl />
            </Example>
          </div>
          <Example title="المدفوعات">
            <DataTableRtl />
          </Example>
        </Section>
      </main>
    </Document>
  )
}

export function Echo(handle: Handle<{ stylesheets: string[]; fields: Array<[string, string]> }>) {
  return () => {
    let { stylesheets, fields } = handle.props

    return (
      <Document title="Received" stylesheets={stylesheets}>
        <main mix={pageStyles}>
          <h1 mix={titleStyles}>Received</h1>
          <dl mix={echoListStyles} data-echo="fields">
            {fields.map(([name, value], index) => (
              <div key={`${name}-${index}`}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a href="/">Back to the examples</a>
        </main>
      </Document>
    )
  }
}

/** The table of /payments: the page of payments the URL names, which its frame shows. */
export function PaymentsTable(handle: Handle<{ rows: Payment[]; rowCount: number; state: DataTableSearchState }>) {
  return () => {
    let { rows, rowCount, state } = handle.props
    return <DataTableInTheUrl rows={rows} rowCount={rowCount} state={state} action="/payments" target="payments" />
  }
}

/** /payments: a heading, then the table in a frame named payments, with the URL's search. */
export function PaymentsPage(handle: Handle<{ stylesheets: string[]; script: ScriptEntry; search: string }>) {
  return () => {
    let { stylesheets, script, search } = handle.props

    return (
      <Document title="Payments in the URL" stylesheets={stylesheets} script={script}>
        <main mix={pageStyles}>
          <header mix={headerStyles}>
            <h1 mix={titleStyles}>Payments</h1>
            <p mix={mutedStyles}>
              The sort, the filter, the rows per page and the page live in the URL. Each is a GET form or link to
              /payments, which works without JavaScript; with it, only the frame below reloads.
            </p>
          </header>
          <Frame name="payments" src={`/payments/table${search}`} />
        </main>
      </Document>
    )
  }
}
