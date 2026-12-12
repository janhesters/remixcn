// The pointer drag fixture: plain elements with the shared drag mixin on one
// synthetic page. It is a test fixture for end-to-end tests, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { DragForm, DragPad, NestedPads } from './islands.tsx'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const pageStyles = css({
  maxWidth: '48rem',
  marginInline: 'auto',
  padding: space(6),
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(8),
})
const titleStyles = css({ margin: 0, fontSize: 'var(--text-3xl)', lineHeight: 'var(--text-3xl--line-height)' })
const sectionStyles = css({ display: 'grid', gap: space(3), '& h2, & p': { margin: 0 } })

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
          <title>RemixCN pointer drag</title>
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

export function GesturePage(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={pageStyles}>
        <h1 mix={titleStyles}>Pointer drag</h1>
        <section mix={sectionStyles}>
          <h2>Horizontal pad</h2>
          <p>Drag sideways. A vertical drag, or a press that doesn't move, is left to the browser.</p>
          <DragPad />
        </section>
        <section mix={sectionStyles}>
          <h2>Nested pads</h2>
          <p>The inner pad drags sideways, the pad around it up and down.</p>
          <NestedPads />
        </section>
        <section mix={sectionStyles}>
          <h2>Submit button</h2>
          <p>A native submit button with the default drag. A click submits; a drag doesn't.</p>
          <DragForm />
        </section>
      </main>
    </Document>
  )
}
