// A synthetic page for scroll-follow.ts and announce.tsx on plain elements:
// one build log and one live region in a client entry. It is a local
// fixture for the end-to-end tests, not the public site.
import type { ScriptEntry } from 'remix/assets'
import { css } from 'remix/component'
import type { Handle } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { BuildLog } from './islands.tsx'

const pageStyles = css({
  maxWidth: '40rem',
  marginInline: 'auto',
  padding: 'calc(var(--spacing) * 6)',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 'calc(var(--spacing) * 4)',
})

export function ScrollFollowPage(handle: Handle<{ stylesheets: string[]; script: ScriptEntry; lines: number }>) {
  return () => {
    let { stylesheets, script, lines } = handle.props

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>RemixCN scroll following and announcements</title>
          {stylesheets.map((href) => (
            <link key={href} rel="stylesheet" href={href} />
          ))}
          <ImportMap value={script.importMap} />
          {script.preloads.map((href) => (
            <link key={href} rel="modulepreload" href={href} />
          ))}
          <script type="module" src={script.href}></script>
        </head>
        <body>
          <main mix={pageStyles}>
            <h1>Scroll following and announcements</h1>
            <BuildLog lines={lines} />
          </main>
        </body>
      </html>
    )
  }
}
