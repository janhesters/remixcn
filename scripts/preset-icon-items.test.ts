import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { iconLibraryOptions } from '../packages/cli/src/preset.ts'
import { presetAssetFiles } from '../packages/cli/src/preset-asset-files.ts'
import { presetComponentIcons } from '../packages/cli/src/preset-icons.ts'
import { iconExports, presetIconItems } from './preset-icon-items.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path: string) => readFileSync(join(root, path), 'utf8')

/** Each icon's SVG elements, with their attributes in a fixed order, as a file draws them. */
function drawings(source: string) {
  let icons = new Map<string, string[]>()
  for (let match of source.matchAll(/export function (\w+Icon)\(handle: Handle<IconProps>\) \{([\s\S]*?)\n\}/g)) {
    let elements = [...match[2]!.matchAll(/<(path|circle|line|rect|polyline|polygon|ellipse)\b([^>]*)\/>/g)]
    icons.set(
      match[1]!,
      elements.map(([, tag, attributes]) => `${tag} ${[...attributes!.matchAll(/[\w-]+="[^"]*"/g)].sort().join(' ')}`),
    )
  }
  return icons
}

describe('the icon libraries’ items', () => {
  it('are the files scripts/preset-icon-items.ts writes from icons.tsx and the glyph data', async () => {
    for (let [path, content] of await presetIconItems())
      assert.equal(read(path), content, `${path}: run bun scripts/preset-icon-items.ts`)
  })

  it('draw every icon RemixCN’s components import, with the same Icon', () => {
    let icons = read('registry/lib/icons.tsx')
    assert.deepEqual(iconExports(icons), Object.keys(presetComponentIcons))
    let wrapper = icons.slice(icons.indexOf('export interface IconProps'), icons.indexOf('export function CheckIcon'))
    for (let { value } of iconLibraryOptions) {
      let file = read(`registry/lib/icons-${value}.tsx`)
      assert.deepEqual(iconExports(file), iconExports(icons), value)
      assert.ok(file.includes(wrapper), value)
    }
  })

  it('draw Lucide exactly as RemixCN’s own icons, which come from the same release', () => {
    assert.deepEqual(drawings(read('registry/lib/icons-lucide.tsx')), drawings(read('registry/lib/icons.tsx')))
  })

  it('pin the hash of every preset file the registry serves', () => {
    for (let [path, hash] of Object.entries(presetAssetFiles)) {
      assert.equal(
        `sha256-${createHash('sha256')
          .update(readFileSync(join(root, path)))
          .digest('base64')}`,
        hash,
        path,
      )
    }
  })
})
