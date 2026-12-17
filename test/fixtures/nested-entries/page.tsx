import { ImportMap } from 'remix/component/server'
import type { ImportMapData } from 'remix/component/server'
import type { Handle } from 'remix/component'

import { InnerEntry, OuterEntry, ThemeContext } from './entries.tsx'

export function NestedEntriesPage(handle: Handle<{ script: { href: string; importMap: ImportMapData } }>) {
  return () => {
    let { script } = handle.props
    return (
      <html lang="en">
        <head>
          <ImportMap value={script.importMap} />
          <script type="module" src={script.href}></script>
        </head>
        <body>
          <ThemeContext value="studio">
            <OuterEntry>
              <InnerEntry label="Clicks" />
            </OuterEntry>
          </ThemeContext>
        </body>
      </html>
    )
  }
}
