/// <reference types="remix/assets/types/hmr" />
// Development-only browser entry for `bun run docs:dev` (supervised by remix/bun-hmr).
// Uses multiple-import-maps-polyfill for cross-browser HMR module updates, disables
// HTTP/history caching so edits always render fresh, and reloads the top frame on
// server:update events. Normal `bun run docs`, `build:site`, `preview:site` and
// `release` use apps/docs/app/public/entry.ts and never load this module.
import { defaultResolveFrame, run } from 'remix/component'
import { detectMultipleImportMapSupport, importModule, preloadShim } from 'remix/multiple-import-maps-polyfill'

import { pageTheme } from '../../../../registry/lib/theme-keeper.ts'
import { keepClearOfHeader } from '../public/header-offset.ts'
import { highlightOnOpen } from '../public/highlight-on-open.ts'
import { keepTargetInPlace } from '../public/keep-target.ts'
import { languagePreviewExport, previewExport } from '../public/preview-entry.ts'
import { revealFocusInRows } from '../public/scroll-row.ts'
import { keepThemeColor } from '../public/theme-color.ts'

pageTheme()
keepThemeColor(document)
keepClearOfHeader(document)
highlightOnOpen(document)
revealFocusInRows(document)
keepTargetInPlace(document)

let app = run({
  async loadModule(moduleUrl, exportName) {
    // An example module's previews: the entry that renders its examples in their guarded preview.
    if (exportName === previewExport) {
      let [module, guard] = await Promise.all([importModule(moduleUrl), import('../public/example-guard.tsx')])
      return guard.examplePreviewEntry(module, moduleUrl)
    }
    // The same for its right-to-left examples, whose readers pick their language.
    if (exportName === languagePreviewExport) {
      let [module, languages] = await Promise.all([importModule(moduleUrl), import('../public/example-languages.tsx')])
      return languages.languagePreviewEntry(module, moduleUrl)
    }
    let module = await importModule(moduleUrl)
    let Component = module[exportName]
    if (typeof Component !== 'function') throw new Error(`Unknown component: ${moduleUrl}#${exportName}`)
    return Component
  },
  async processClientEntryPreloads(preloads) {
    if (await detectMultipleImportMapSupport()) return preloads
    preloadShim(preloads)
    return []
  },
  resolveFrame(src, options) {
    return defaultResolveFrame(src, options, {
      fetch(url, init) {
        return globalThis.fetch(url, { ...init, cache: 'no-store' })
      },
    })
  },
})

app.addEventListener('error', (event) => console.error('Component error:', event.error))

if (import.meta.hot) {
  import.meta.hot.on('server:update', async () => {
    try {
      await app.ready()
      await app.frames.top.reload()
    } catch (error) {
      console.error('Error reloading top frame on server update:', error)
    }
  })
}

await app.ready()
document.documentElement.dataset.ready = 'true'
