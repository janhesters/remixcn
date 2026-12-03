import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { presetFontFace, presetFontFaces } from '../packages/cli/src/preset-fonts.ts'
import { woff2Copyright } from './woff2.ts'

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url))

describe('the WOFF2 copyright reader', () => {
  it('gives each preset face the copyright its shipped file carries', () => {
    for (let face of presetFontFaces) {
      assert.equal(face.attribution, woff2Copyright(read(face.file)), face.font)
    }
  })

  it('credits Adobe and the reserved name Source for Source Sans 3, which its release’s license calls Google’s', () => {
    let face = presetFontFace('source-sans-3')
    assert.match(face.attribution, /Adobe/)
    assert.match(face.attribution, /Reserved Font Name ‘Source’/)
    assert.match(read(face.notice).toString('utf8'), /^Google Inc\./)
  })

  it('refuses a file that isn’t WOFF2', () => {
    assert.throws(() => woff2Copyright(read(presetFontFace('inter').notice)), /not a WOFF2 file/)
  })
})
