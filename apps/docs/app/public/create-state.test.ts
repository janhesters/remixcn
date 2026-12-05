import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  defaultPreset,
  encodePreset,
  parsePresetCode,
  presetFields,
  stylePresets,
  updatePreset,
} from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField } from '../../../../packages/cli/src/preset.ts'
import { presetFontStack, systemFontStacks } from '../../../../packages/cli/src/preset-fonts.ts'
import { resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'
import {
  acceptsFrameCommand,
  canRedo,
  canUndo,
  commandMessage,
  editorHref,
  historyCode,
  presetMessage,
  presetStyleSheet,
  readCharacterKeys,
  readEditorUrl,
  readFrameMessage,
  readPresetMessage,
  readShortcutsMessage,
  readyMessage,
  recordHistory,
  redoHistory,
  resetPreset,
  shortcutCommand,
  shortcutsMessage,
  shortcutsOff,
  shuffleCodes,
  shufflePreset,
  shufflePresets,
  startHistory,
  undoHistory,
} from './create-state.ts'
import type { ShortcutKey } from './create-state.ts'

const items = ['sample', 'button', 'sidebar-07']

function preset(changes: Partial<Record<PresetField, string>>): PresetConfig {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok, 'the test preset passes the rules')
  return applied.config
}

const key = (value: string, modifiers: Partial<ShortcutKey> = {}): ShortcutKey => ({
  key: value,
  shiftKey: false,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
  ...modifiers,
})

describe('the editor URL', () => {
  it('writes a preset and a canvas that reading the URL gives back, and leaves the style sample out', () => {
    let blue = preset({ theme: 'blue', radius: 'large' })

    assert.equal(editorHref('/create/', blue, 'sample'), `/create/?preset=${encodePreset(blue)}`)
    let link = new URL(editorHref('/create/', blue, 'button'), 'https://remixcn.com')
    assert.deepEqual(readEditorUrl(link.search, items, defaultPreset), { config: blue, item: 'button' })
  })

  it('opens the default preset and the style sample without a query, and the sample for a canvas the site lacks', () => {
    assert.deepEqual(readEditorUrl('', items, preset({ theme: 'red' })), { config: defaultPreset, item: 'sample' })
    assert.equal(readEditorUrl('?preset=b0&item=nope', items, defaultPreset).item, 'sample')
  })

  it('keeps the preset the editor shows, and says why, when the URL names one the parser refuses', () => {
    let current = preset({ theme: 'green' })
    let read = readEditorUrl('?preset=zz', items, current)

    assert.deepEqual(read.config, current)
    assert.equal(read.failure?.kind, 'malformed-code')
  })
})

describe('the editor history', () => {
  it('undoes and redoes through the recorded presets, and a new one drops the ones after it', () => {
    let history = recordHistory(recordHistory(startHistory('b0'), 'b1'), 'b2')
    assert.equal(recordHistory(history, 'b2'), history, 'the preset it shows already records nothing')

    let undone = undoHistory(undoHistory(history))
    assert.equal(historyCode(undone), 'b0')
    assert.equal(canUndo(undone), false)
    assert.equal(undoHistory(undone), undone)
    assert.equal(historyCode(redoHistory(undone)), 'b1')

    let branched = recordHistory(redoHistory(undone), 'b9')
    assert.deepEqual(branched.entries, ['b0', 'b1', 'b9'])
    assert.equal(canRedo(branched), false)
  })
})

describe('shuffle', () => {
  it('picks from upstream’s curated presets, each passing the editor’s rules', () => {
    assert.ok(shufflePresets.length >= 20, `${shufflePresets.length} of ${shuffleCodes.length} curated codes apply`)
    for (let config of shufflePresets) {
      let applied = updatePreset(config, {})
      assert.ok(applied.ok && encodePreset(applied.config) === encodePreset(config))
    }
  })

  it('always moves to another legal preset, whichever random start it takes', () => {
    for (let step = 0; step < 10; step++) {
      let next = shufflePreset(defaultPreset, new Set(), () => step / 10)
      assert.notEqual(encodePreset(next), encodePreset(defaultPreset))
      assert.equal(parsePresetCode(encodePreset(next)).ok, true)
    }
  })

  it('keeps every locked choice, also those the rules tie to others', () => {
    let current = preset({
      baseColor: 'stone',
      theme: 'stone',
      chartColor: 'blue',
      menuAccent: 'bold',
      font: 'figtree',
    })
    let lockSets: PresetField[][] = [
      ['theme'],
      ['theme', 'chartColor', 'font'],
      ['menuAccent'],
      ['style', 'radius', 'iconLibrary'],
      ['fontHeading', 'baseColor'],
    ]
    for (let fields of lockSets) {
      let locks = new Set(fields)
      for (let step = 0; step < 10; step++) {
        let next = shufflePreset(current, locks, () => step / 10)
        for (let field of fields) assert.equal(next[field], current[field], `${field} stays locked`)
        assert.equal(parsePresetCode(encodePreset(next)).ok, true)
      }
    }
  })

  it('keeps the current preset when every choice is locked', () => {
    let current = preset({ theme: 'blue' })
    assert.equal(shufflePreset(current, new Set(presetFields)), current)
  })
})

describe('reset', () => {
  it('goes back to the current style’s own preset, as upstream’s reset does', () => {
    let lyra = stylePresets.find((entry) => entry.config.style === 'lyra')!.config
    assert.deepEqual(resetPreset(preset({ style: 'lyra', theme: 'red' })), lyra)
  })
})

describe('shortcuts', () => {
  it('binds upstream’s keys when nothing else is open', () => {
    assert.equal(shortcutCommand(key('p', { ctrlKey: true }), false, 'none'), 'navigate')
    assert.equal(shortcutCommand(key('p', { metaKey: true }), false, 'none'), 'navigate')
    assert.equal(shortcutCommand(key('o'), false, 'none'), 'open-preset')
    assert.equal(shortcutCommand(key('r'), false, 'none'), 'shuffle')
    assert.equal(shortcutCommand(key('d'), false, 'none'), 'toggle-theme')
    assert.equal(shortcutCommand(key('z', { ctrlKey: true }), false, 'none'), 'undo')
    assert.equal(shortcutCommand(key('Z', { metaKey: true, shiftKey: true }), false, 'none'), 'redo')
    assert.equal(shortcutCommand(key('y', { ctrlKey: true }), false, 'none'), 'redo')
    assert.equal(shortcutCommand(key('R', { shiftKey: true }), false, 'none'), 'reset')
    assert.equal(shortcutCommand(key('r', { altKey: true }), false, 'none'), undefined)
  })

  it('leaves keys typed into a field to the field, apart from the item search', () => {
    for (let typed of [key('r'), key('d'), key('z', { ctrlKey: true }), key('R', { shiftKey: true })]) {
      assert.equal(shortcutCommand(typed, true, 'none'), undefined)
    }
    assert.equal(shortcutCommand(key('p', { ctrlKey: true }), true, 'navigate'), 'navigate')
  })

  it('leaves keys to an open dialog or menu, apart from closing the item search and confirming the reset', () => {
    assert.equal(shortcutCommand(key('r'), false, 'other'), undefined)
    assert.equal(shortcutCommand(key('p', { ctrlKey: true }), false, 'other'), undefined)
    assert.equal(shortcutCommand(key('r'), false, 'navigate'), undefined)
    assert.equal(shortcutCommand(key('p', { ctrlKey: true }), false, 'navigate'), 'navigate')
    assert.equal(shortcutCommand(key('R', { shiftKey: true }), false, 'reset'), 'reset')
    assert.equal(shortcutCommand(key('r'), false, 'reset'), undefined)
  })

  it('runs no key that types a character while single-key shortcuts are off', () => {
    let characters = [key('r'), key('o'), key('d'), key('D', { shiftKey: true }), key('R', { shiftKey: true })]
    for (let pressed of characters) {
      assert.notEqual(shortcutCommand(pressed, false, 'none', true), undefined, `${pressed.key} runs while on`)
      assert.equal(shortcutCommand(pressed, false, 'none', false), undefined, `${pressed.key} runs nothing while off`)
    }
    assert.equal(shortcutCommand(key('D', { shiftKey: true }), false, 'none'), 'toggle-theme')
    assert.equal(shortcutCommand(key('R', { shiftKey: true }), false, 'reset', true), 'reset')
    assert.equal(shortcutCommand(key('R', { shiftKey: true }), false, 'reset', false), undefined)
  })

  it('keeps the Ctrl and ⌘ keys while single-key shortcuts are off', () => {
    assert.equal(shortcutCommand(key('p', { ctrlKey: true }), false, 'none', false), 'navigate')
    assert.equal(shortcutCommand(key('p', { metaKey: true }), true, 'navigate', false), 'navigate')
    assert.equal(shortcutCommand(key('z', { ctrlKey: true }), false, 'none', false), 'undo')
    assert.equal(shortcutCommand(key('Z', { metaKey: true, shiftKey: true }), false, 'none', false), 'redo')
    assert.equal(shortcutCommand(key('y', { ctrlKey: true }), false, 'none', false), 'redo')
  })

  it('starts with single-key shortcuts on unless the browser kept them off', () => {
    assert.equal(readCharacterKeys(null), true)
    assert.equal(readCharacterKeys(undefined), true)
    assert.equal(readCharacterKeys('on'), true)
    assert.equal(readCharacterKeys('garbage'), true)
    assert.equal(readCharacterKeys(shortcutsOff), false)
  })

  it('runs a command a frame passed on only while the editor’s setting allows its key', () => {
    for (let command of ['open-preset', 'shuffle', 'toggle-theme', 'reset'] as const) {
      assert.equal(acceptsFrameCommand(command, true), true)
      assert.equal(acceptsFrameCommand(command, false), false, `${command} runs nothing while off`)
    }
    for (let command of ['navigate', 'undo', 'redo'] as const) {
      assert.equal(acceptsFrameCommand(command, false), true, `${command} keeps its Ctrl or ⌘ key`)
    }
  })
})

describe('frame messages', () => {
  it('carry a preset to the frame only through the shared parser', () => {
    let blue = preset({ theme: 'blue' })
    assert.deepEqual(readPresetMessage(presetMessage(blue)), blue)
    assert.equal(readPresetMessage({ ...presetMessage(blue), code: 'b!!' }), undefined)
    assert.equal(readPresetMessage({ ...presetMessage(blue), source: 'elsewhere' }), undefined)
    assert.equal(readPresetMessage({ source: 'remixcn-create', type: 'preset', code: 7 }), undefined)
    assert.equal(readPresetMessage('b0'), undefined)
  })

  it('carry only the editor’s own commands back', () => {
    assert.deepEqual(readFrameMessage(readyMessage()), { type: 'ready' })
    assert.deepEqual(readFrameMessage(commandMessage('undo')), { type: 'command', command: 'undo' })
    assert.equal(readFrameMessage({ ...commandMessage('undo'), command: 'eval' }), undefined)
    assert.equal(readFrameMessage({ type: 'ready' }), undefined)
    assert.equal(readFrameMessage(null), undefined)
  })

  it('carry the editor’s single-key setting to the frame', () => {
    assert.equal(readShortcutsMessage(shortcutsMessage(false)), false)
    assert.equal(readShortcutsMessage(shortcutsMessage(true)), true)
    assert.equal(readShortcutsMessage({ ...shortcutsMessage(false), characterKeys: 'false' }), undefined)
    assert.equal(readShortcutsMessage({ ...shortcutsMessage(false), source: 'elsewhere' }), undefined)
    assert.equal(readShortcutsMessage(presetMessage(defaultPreset)), undefined)
    assert.equal(readFrameMessage(shortcutsMessage(false)), undefined)
  })
})

describe('the preview stylesheet', () => {
  it('sets every color for both schemes, the radius and the fonts, and paints translucent inverted menus', () => {
    let config = preset({
      theme: 'blue',
      radius: 'large',
      fontHeading: 'playfair-display',
      menuColor: 'inverted-translucent',
    })
    let resolved = resolvePreset(config)
    let sheet = presetStyleSheet(resolved)

    assert.ok(
      sheet.includes(`--primary: light-dark(${resolved.tokens.light.primary}, ${resolved.tokens.dark.primary});`),
    )
    assert.ok(sheet.includes(`--radius: ${resolved.tokens.shared.radius};`))
    assert.ok(sheet.includes(`--font-sans: ${presetFontStack('inter')};`))
    assert.ok(sheet.includes(`--font-heading: 'Playfair Display Variable', ${systemFontStacks.serif};`))
    assert.ok(sheet.includes('@layer base'))
    assert.ok(sheet.includes('color-scheme: dark'))
    assert.ok(sheet.includes('backdrop-filter'))
    assert.ok(!presetStyleSheet(resolvePreset(defaultPreset)).includes('color-scheme: dark'))
  })

  it('sets an inherited heading in the body’s own local face and system stack, also a monospace one', () => {
    let resolved = resolvePreset(preset({ font: 'jetbrains-mono', fontHeading: 'inherit' }))
    let sheet = presetStyleSheet(resolved)
    let stack = `'JetBrains Mono Variable', ${systemFontStacks.mono}`

    assert.ok(sheet.includes(`--font-sans: ${stack};`))
    assert.ok(sheet.includes(`--font-heading: ${stack};`), 'not the theme’s own --font-mono')
  })
})
