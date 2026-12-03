import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { fontOptions } from './preset.ts'
import {
  presetFontFace,
  presetFontFaceRules,
  presetFontFaces,
  presetFontStack,
  systemFontStacks,
} from './preset-fonts.ts'

const root = new URL('../../../', import.meta.url)
const read = (file: string) => readFileSync(new URL(file, root))

describe('the preset fonts', () => {
  it('map every font choice to one local Latin face of the family its picker names', () => {
    assert.deepEqual(
      presetFontFaces.map((face) => face.font),
      fontOptions.map((option) => option.value),
    )
    for (let option of fontOptions) {
      let face = presetFontFace(option.value)
      assert.ok(option.family.startsWith(`'${face.family}', `), `${option.value}: ${face.family}`)
      assert.match(face.file, new RegExp(`^registry/presets/fonts/${option.value}/${option.value}-latin-`))
      assert.match(face.unicodeRange, /^U\+0000-00FF,/, `${option.value}: the Latin subset`)
    }
  })

  it('keep the static Instrument Serif face and every other family’s weight range', () => {
    for (let face of presetFontFaces) {
      if (face.font === 'instrument-serif') {
        assert.deepEqual([face.weight, face.format, face.style], ['400', 'woff2', 'normal'])
      } else {
        assert.match(face.weight, /^\d+ \d+$/, `${face.font}: a variable weight range`)
        assert.equal(face.format, 'woff2-variations', face.font)
      }
    }
  })

  it('ship each face as a WOFF2 file beside its release’s license text', () => {
    for (let face of presetFontFaces) {
      assert.equal(read(face.file).subarray(0, 4).toString('latin1'), 'wOF2', face.file)
      let notice = read(face.notice).toString('utf8')
      let license = face.license === 'OFL-1.1' ? 'SIL OPEN FONT LICENSE Version 1.1' : 'Apache License'
      assert.ok(notice.includes(license), `${face.notice} holds the ${face.license} text`)
      assert.ok(face.attribution.length > 0, `${face.font} names its copyright`)
    }
  })

  it('fall back to the system stack of each font’s type', () => {
    assert.equal(presetFontStack('inter'), `'Inter Variable', ${systemFontStacks.sans}`)
    assert.equal(presetFontStack('jetbrains-mono'), `'JetBrains Mono Variable', ${systemFontStacks.mono}`)
    assert.equal(presetFontStack('instrument-serif'), `'Instrument Serif', ${systemFontStacks.serif}`)
  })

  it('write a swapping @font-face rule for every face, with the URL the caller gives', () => {
    let css = presetFontFaceRules((face) => `/fonts/${face.font}.woff2`)

    assert.equal(css.match(/@font-face/g)?.length, fontOptions.length)
    assert.equal(css.match(/font-display: swap;/g)?.length, fontOptions.length)
    assert.ok(css.includes('font-family: "Instrument Serif";\n  font-style: normal;'))
    assert.ok(css.includes('src: url("/fonts/inter.woff2") format("woff2-variations");'))
  })
})
