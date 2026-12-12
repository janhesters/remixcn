// The pending mixin's forms on one synthetic page, as an app's route would
// render them. A test fixture for end-to-end tests, not the public site.
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { InvoiceForms } from './islands.tsx'

export interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

export interface NavigationPageProps {
  stylesheets: string[]
  script: ScriptEntry
  /** What the server did with the last post. */
  notice?: string
}

export function NavigationPage(handle: Handle<NavigationPageProps>) {
  return () => {
    let { stylesheets, script, notice } = handle.props

    return (
      <Document title="RemixCN pending navigation" stylesheets={stylesheets} script={script}>
        <main>
          <h1>Pending navigation</h1>
          <p>A synthetic test fixture with invented data, not the public site.</p>
          <InvoiceForms />
          <p role="status">{notice ?? ''}</p>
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
