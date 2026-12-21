// Popups built on the shared popup helper with plain elements, on one
// synthetic page. It is a test fixture for end-to-end tests, not the public
// site.
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { PopupBasic, PopupModal, PopupNested } from './islands.tsx'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

function Document(handle: Handle<{ stylesheets: string[]; script: ScriptEntry; children?: RemixNode }>) {
  return () => {
    let { stylesheets, script, children } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="color-scheme" content="light dark" />
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <title>RemixCN popup fixture</title>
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

export function PopupExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main>
        <h1>Popups</h1>
        <section data-example="basic">
          <PopupBasic />
        </section>
        <section data-example="modal">
          <PopupModal />
        </section>
        <p>
          <button type="button">After the popups</button>
        </p>
      </main>
    </Document>
  )
}

export function PopupNestedExamples(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main>
        <h1>Nested popups</h1>
        <section data-example="nested">
          <PopupNested />
        </section>
        <p>
          <button type="button">After the popups</button>
        </p>
      </main>
    </Document>
  )
}
