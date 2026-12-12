// A synthetic page of disclosures built only from the shared disclosure
// mixins: one that starts closed, one that starts open, and one hidden until
// found. It is a test fixture for end-to-end tests, not the public site.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'

import { DetailsCard } from './islands.tsx'

interface ScriptEntry {
  href: string
  importMap: ImportMapData
  preloads: readonly string[]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const mainStyles = css({
  display: 'grid',
  gap: space(4),
  maxWidth: '40rem',
  marginInline: 'auto',
  padding: space(6),
  fontFamily: 'var(--font-sans)',
  color: 'var(--foreground)',
  background: 'var(--background)',
})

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

export function DisclosureMixins(handle: Handle<{ stylesheets: string[]; script: ScriptEntry }>) {
  return () => (
    <Document title="RemixCN disclosure mixins" stylesheets={handle.props.stylesheets} script={handle.props.script}>
      <main mix={mainStyles}>
        <h1>Order details</h1>
        <DetailsCard id="shipping" label="Shipping" text="Express delivery takes two days." />
        <DetailsCard id="returns" label="Returns" text="Returns are free for 30 days." defaultOpen />
        <DetailsCard id="customs" label="Customs" text="Customs fees are included in the price." hiddenUntilFound />
      </main>
    </Document>
  )
}
