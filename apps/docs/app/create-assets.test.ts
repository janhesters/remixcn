import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { iconLibraryOptions } from '../../../packages/cli/src/preset.ts'
import { presetFontFaceRules } from '../../../packages/cli/src/preset-fonts.ts'

const plain = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, '')
const css = plain(readFileSync(new URL('./public/create-assets.css', import.meta.url), 'utf8'))
const faces = css.indexOf('@font-face')

describe('the Create preview sheet', () => {
  it('declares exactly the faces of the shared font mapping, at their files beside the registry', () => {
    let declared = presetFontFaceRules((face) => `../../../../${face.file}`)

    assert.equal(css.slice(faces), plain(declared))
  })

  it('hides every library’s drawing but the one the root names, and Lucide’s only once a preset names another', () => {
    let rules = css.slice(0, faces)

    for (let { value } of iconLibraryOptions) {
      if (value === 'lucide') continue
      assert.ok(rules.includes(`:root:not([data-preset-icon-library="${value}"])[data-preset-icon="${value}"]`), value)
    }
    assert.ok(
      rules.includes(
        ':root[data-preset-icon-library]:not([data-preset-icon-library="lucide"])[data-preset-icon="lucide"]',
      ),
    )
  })
})
