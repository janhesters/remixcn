// The Form recipe on one synthetic page, as an app's route would render it.
// It is a test fixture for browser tests and UI reviews, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { InvoiceForm } from '../../../registry/examples/form.tsx'
import type { InvoiceFormResult } from '../../../registry/examples/form.tsx'

export interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const shrinkingColumn = 'minmax(0, 1fr)'

const pageStyles = css({
  maxWidth: '40rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(8),
  '@media (max-width: 40rem)': { padding: space(4), gap: space(6) },
})
const headerStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(2),
  '& p': { margin: 0, overflowWrap: 'anywhere' },
})
const titleStyles = css({
  margin: 0,
  fontSize: 'var(--text-3xl)',
  lineHeight: 'var(--text-3xl--line-height)',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  overflowWrap: 'anywhere',
})
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})
const exampleStyles = css({
  display: 'grid',
  gridTemplateColumns: shrinkingColumn,
  gap: space(4),
  margin: 0,
  padding: space(6),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  '@media (max-width: 40rem)': { padding: space(4) },
})

export interface FormExamplesProps extends InvoiceFormResult {
  stylesheets: string[]
  script: ScriptEntry
  notice?: string
}

export function FormExamples(handle: Handle<FormExamplesProps>) {
  return () => {
    let { stylesheets, script, values, errors, formError, notice } = handle.props

    return (
      <Document title="RemixCN Form recipe" stylesheets={stylesheets} script={script}>
        <main mix={pageStyles}>
          <header mix={headerStyles}>
            <h1 mix={titleStyles}>Form</h1>
            <p>A native form that posts to the server, which validates it and answers with errors or a redirect.</p>
            <p mix={mutedStyles}>
              A synthetic test fixture with invented data, not the public site. Try an empty form, an amount over
              10,000, or a customer named Closed Account Ltd.
            </p>
          </header>
          <figure mix={exampleStyles} data-example="form">
            <InvoiceForm action="/invoices" values={values} errors={errors} formError={formError} notice={notice} />
          </figure>
        </main>
      </Document>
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
