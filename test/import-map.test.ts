import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { resolveImport } from './import-map.ts'

const page = 'http://localhost/docs/'
const map = {
  imports: { '/registry/lib/theme.ts': '/assets/registry/lib/theme.ts.js', 'lib/': '/assets/lib/' },
  scopes: {
    '/assets/registry/': { '#remixcn/ui/button.tsx': '/assets/registry/ui/button.tsx.js' },
    '/assets/registry/blocks/': { '#remixcn/ui/button.tsx': '/assets/registry/blocks/button.tsx.js' },
    '/assets/npm/': { '@remix-run/component': '/assets/npm/component/index.js' },
  },
}
const resolve = (importer: string, specifier: string) =>
  resolveImport(map, page, `http://localhost${importer}`, specifier)

describe('an import through the page’s import map', () => {
  it('takes a bare specifier only from a scope that holds its importer', () => {
    assert.equal(
      resolve('/assets/registry/ui/dialog.tsx.js', '#remixcn/ui/button.tsx'),
      'http://localhost/assets/registry/ui/button.tsx.js',
    )
    assert.equal(resolve('/assets/app/entry.ts.js', '#remixcn/ui/button.tsx'), undefined)
    assert.equal(resolve('/assets/registry/ui/dialog.tsx.js', '@remix-run/component'), undefined)
  })

  it('prefers the most specific scope that holds the importer', () => {
    assert.equal(
      resolve('/assets/registry/blocks/page.tsx.js', '#remixcn/ui/button.tsx'),
      'http://localhost/assets/registry/blocks/button.tsx.js',
    )
  })

  it('maps a relative import that climbs out of the assets by the URL it resolves to, from any importer', () => {
    assert.equal(
      resolve('/assets/app/public/entry.ts.js', '../../../registry/lib/theme.ts'),
      'http://localhost/assets/registry/lib/theme.ts.js',
    )
  })

  it('keeps a relative import nothing maps, and maps a prefix', () => {
    assert.equal(resolve('/assets/app/entry.ts.js', './chrome.tsx.js'), 'http://localhost/assets/app/chrome.tsx.js')
    assert.equal(resolve('/assets/app/entry.ts.js', 'lib/aria.ts'), 'http://localhost/assets/lib/aria.ts')
  })
})
