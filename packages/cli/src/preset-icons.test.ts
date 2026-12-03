import { existsSync, readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { iconLibraryOptions } from './preset.ts'
import { presetIconGlyphs } from './preset-icon-glyphs.ts'
import {
  presetIconDrawing,
  presetIconGridRoles,
  presetIconLibraries,
  presetIconRoleNames,
  presetIconRoles,
} from './preset-icons.ts'

const root = new URL('../../../', import.meta.url)
const libraries = iconLibraryOptions.map(({ value }) => value)

describe('the preset icons', () => {
  it('draw every role in every icon library a preset may name', () => {
    for (let role of presetIconRoleNames) {
      for (let library of libraries) {
        let drawing = presetIconDrawing(role, library)
        assert.equal(drawing.glyph, presetIconRoles[role][library])
        assert.ok(drawing.nodes.length > 0, `${role} in ${library}`)
        for (let [tag, attributes] of drawing.nodes) {
          assert.match(tag, /^(path|circle|ellipse|line|polyline|rect)$/, `${role} in ${library}`)
          assert.ok(!Object.keys(attributes).some((name) => /^on|href/i.test(name)), `${role} in ${library}`)
        }
      }
    }
  })

  it('hold exactly the drawings the roles name, so the data and the roles stay in step', () => {
    for (let library of libraries) {
      let named = new Set(presetIconRoleNames.map((role) => presetIconRoles[role][library]))
      assert.deepEqual(Object.keys(presetIconGlyphs[library]).sort(), [...named].sort(), library)
    }
  })

  it('draw the pinned glyphs of a shared icon, which differ in each library', () => {
    let plus = libraries.map((library) => presetIconDrawing('plus', library))
    assert.deepEqual(
      plus.map((drawing) => drawing.glyph),
      ['PlusIcon', 'IconPlus', 'PlusSignIcon', 'PlusIcon', 'RiAddLine'],
    )
    assert.equal(plus[0]!.nodes[0]![1].d, 'M5 12h14')
    assert.equal(plus[2]!.nodes[0]![1]['stroke-width'], '2', 'HugeIcons at the stroke width Create draws')
    assert.equal(plus[3]!.nodes[0]![1].d?.startsWith('M224,128'), true, 'Phosphor on its 256 grid')
    assert.equal(new Set(plus.map((drawing) => JSON.stringify(drawing.nodes))).size, libraries.length)
  })

  it('name the Icon Preview Grid’s 16 roles, and every library’s license texts', () => {
    assert.equal(presetIconGridRoles.length, 16)
    for (let role of presetIconGridRoles) assert.ok(presetIconRoleNames.includes(role), role)
    for (let library of libraries) {
      let { notices } = presetIconLibraries[library]
      assert.ok(notices.length > 0, library)
      for (let notice of notices) {
        assert.ok(existsSync(new URL(notice, root)), notice)
        assert.match(readFileSync(new URL(notice, root), 'utf8'), /Copyright|Apache License/, notice)
      }
    }
  })
})
