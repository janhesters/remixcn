// Starts the site in the browser: the reader's theme and the browser's theme
// color that follows it, keyboard focus and link targets kept clear of the
// header, the colors of long source once it's opened, the focused link of a
// row that scrolls sideways kept in view, the gallery block a link opened kept
// in its place, then Remix's runtime, which hydrates the client entries and
// opens same-site links in place.
// data-ready on <html> tells the browser tests that the first page hydrated.
import { run } from 'remix/component'

import { pageTheme } from '../../../../registry/lib/theme-keeper.ts'
import { createDocsFrameHandlers } from './frame-cache.ts'
import { keepClearOfHeader } from './header-offset.ts'
import { highlightOnOpen } from './highlight-on-open.ts'
import { keepTargetInPlace } from './keep-target.ts'
import { languagePreviewExport, previewExport } from './preview-entry.ts'
import { revealFocusInRows } from './scroll-row.ts'
import { keepThemeColor } from './theme-color.ts'

pageTheme()
keepThemeColor(document)
keepClearOfHeader(document)
highlightOnOpen(document)
revealFocusInRows(document)
keepTargetInPlace(document)

function detectBasePath(): string {
  let describedBy = document.querySelector('link[rel="describedby"]')?.getAttribute('href')
  if (!describedBy) return '/'
  try {
    let pathname = new URL(describedBy, location.origin).pathname
    return pathname.endsWith('llms.txt') ? pathname.slice(0, -'llms.txt'.length) || '/' : '/'
  } catch {
    return '/'
  }
}

let navigationController = new AbortController()
let { resolveFrame, prefetch } = createDocsFrameHandlers({
  signal: navigationController.signal,
  base: detectBasePath(),
})

let app = run({
  async loadModule(moduleUrl, exportName) {
    // An example module's previews: the entry that renders its examples in their guarded preview.
    if (exportName === previewExport) {
      let [module, guard] = await Promise.all([import(moduleUrl), import('./example-guard.tsx')])
      return guard.examplePreviewEntry(module, moduleUrl)
    }
    // The same for its right-to-left examples, whose readers pick their language.
    if (exportName === languagePreviewExport) {
      let [module, languages] = await Promise.all([import(moduleUrl), import('./example-languages.tsx')])
      return languages.languagePreviewEntry(module, moduleUrl)
    }
    let module = await import(moduleUrl)
    let Component = module[exportName]
    if (typeof Component !== 'function') throw new Error(`Unknown component: ${moduleUrl}#${exportName}`)
    return Component
  },
  resolveFrame,
  prefetch,
})

app.addEventListener('error', (event) => console.error('Component error:', event.error))

await app.ready()
document.documentElement.dataset.ready = 'true'
