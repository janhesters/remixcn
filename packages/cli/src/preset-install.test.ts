import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { CliError } from './errors.ts'
import { defaultPreset, encodePreset, parsePresetCode } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import {
  checkStoredPreset,
  mergePreset,
  parseOnly,
  presetStyleSheetFile,
  readPresetInput,
  storedPreset,
  styledRegistries,
  styledRegistryUrl,
} from './preset-install.ts'
import { presetFontStack } from './preset-fonts.ts'
import { presetCommands, presetStyleSheet, resolvePreset } from './preset-theme.ts'

const preset = (choices: Partial<PresetConfig>): PresetConfig => ({ ...defaultPreset, ...choices })

function failure(run: () => unknown): CliError {
  try {
    run()
  } catch (error) {
    if (error instanceof CliError) return error
    throw error
  }
  throw new Error('expected a CliError')
}

describe('readPresetInput', () => {
  it('reads a code, or the --preset text Create shows', () => {
    let code = encodePreset(preset({ style: 'vega', theme: 'blue' }))
    assert.equal(readPresetInput(code).code, code)
    assert.equal(readPresetInput(`--preset ${code}`).code, code)
  })

  it('refuses a code that does not parse as a usage error', () => {
    let error = failure(() => readPresetInput('z9'))
    assert.equal(error.code, 'USAGE')
    assert.match(error.message, /"z9" isn't a preset code/)
  })
})

describe('parseOnly', () => {
  it('reads theme, font and fonts, in the parts order', () => {
    assert.deepEqual(parseOnly('theme'), ['theme'])
    assert.deepEqual(parseOnly('fonts'), ['font'])
    assert.deepEqual(parseOnly(' font , theme '), ['theme', 'font'])
  })

  it('refuses style, empty and unknown parts', () => {
    for (let value of ['style', '', ',', 'theme,colors']) assert.equal(failure(() => parseOnly(value)).code, 'USAGE')
  })
})

describe('mergePreset', () => {
  let kept = mergePreset(
    undefined,
    preset({ style: 'lyra', iconLibrary: 'phosphor', font: 'jetbrains-mono', theme: 'blue', chartColor: 'blue' }),
  )
  let incoming = preset({
    style: 'maia',
    iconLibrary: 'hugeicons',
    baseColor: 'stone',
    theme: 'rose',
    chartColor: 'emerald',
    radius: 'large',
    menuColor: 'inverted',
    menuAccent: 'bold',
    font: 'figtree',
    fontHeading: 'lora',
  })

  it('takes the whole preset without --only', () => {
    let merged = mergePreset(kept, incoming)
    assert.deepEqual(merged.config, incoming)
    assert.deepEqual(merged.parts, ['style', 'theme', 'font'])
  })

  it('takes only the theme, and keeps the style, icons and fonts', () => {
    let merged = mergePreset(kept, incoming, ['theme'])
    assert.deepEqual(merged.config, {
      ...kept.config,
      baseColor: 'stone',
      theme: 'rose',
      chartColor: 'emerald',
      radius: 'large',
      menuColor: 'inverted',
      menuAccent: 'bold',
    })
    assert.deepEqual(merged.parts, ['style', 'theme', 'font'])
    assert.equal(merged.code, encodePreset(merged.config))
  })

  it('takes only the fonts, and keeps the rest', () => {
    let merged = mergePreset(kept, incoming, ['font'])
    assert.deepEqual(merged.config, { ...kept.config, font: 'figtree', fontHeading: 'lora' })
  })

  it('keeps an app without a preset in its own family, adding only the parts it took', () => {
    let theme = mergePreset(undefined, incoming, ['theme'])
    assert.deepEqual(theme.parts, ['theme'])
    assert.equal(theme.config.style, defaultPreset.style)
    assert.equal(theme.config.font, defaultPreset.font)

    let both = mergePreset(theme, incoming, ['font'])
    assert.deepEqual(both.parts, ['theme', 'font'])
    assert.equal(both.config.theme, 'rose')
    assert.equal(both.config.font, 'figtree')
  })
})

describe('the stored preset', () => {
  it('reads what components.json keeps and lists what it cannot read', () => {
    let code = encodePreset(preset({ style: 'vega' }))
    assert.deepEqual(storedPreset({ preset: { code, parts: ['style', 'theme', 'font'] } })?.config.style, 'vega')
    assert.equal(storedPreset({}), undefined)

    assert.match(checkStoredPreset('b0')[0], /preset must be/)
    assert.match(checkStoredPreset({ code: 'zz', parts: ['theme'] })[0], /preset\.code/)
    assert.match(checkStoredPreset({ code: 'b0', parts: [] })[0], /preset\.parts/)
    assert.match(checkStoredPreset({ code: 'b0', parts: ['theme', 'theme'] })[0], /preset\.parts/)
    assert.match(checkStoredPreset({ code: 'b0', parts: ['icons'] })[0], /preset\.parts/)
    assert.equal(failure(() => storedPreset({ preset: { code: 'b0', parts: ['icons'] } })).code, 'PROJECT')
  })
})

describe('preset.css', () => {
  let config = preset({ theme: 'blue', chartColor: 'blue', font: 'figtree', menuColor: 'inverted-translucent' })
  let resolved = resolvePreset(config)

  it('holds the Create preview’s stylesheet for the whole preset, under its code', () => {
    let file = presetStyleSheetFile(mergePreset(undefined, config))
    let code = encodePreset(config)
    assert.ok(file.startsWith(`/*\n * RemixCN preset ${code}.\n`))
    assert.ok(file.endsWith(presetStyleSheet(resolved)))
  })

  it('holds only the theme for theme only, and only the fonts for fonts only', () => {
    let theme = presetStyleSheetFile(mergePreset(undefined, config, ['theme']))
    assert.ok(theme.includes(`--primary: light-dark(${resolved.tokens.light.primary}`))
    assert.ok(theme.includes('backdrop-filter'))
    assert.ok(!theme.includes('--font-sans'))
    assert.ok(!theme.includes('--font-heading'))
    assert.match(theme, /, theme only\./)

    let font = presetStyleSheetFile(mergePreset(undefined, config, ['font']))
    assert.ok(font.includes(`--font-sans: ${presetFontStack(resolved.fonts.body.value)};`))
    assert.ok(font.includes('font-family: var(--font-heading)'))
    assert.ok(!font.includes('--primary'))
    assert.ok(!font.includes('--radius'))
    assert.ok(!font.includes('color-scheme: dark'))
  })
})

describe('styledRegistries', () => {
  const plain = 'https://remixcn.com/r/{name}.json'

  it('moves RemixCN’s unstyled registry to the style families and keeps a mirror that names {style}', () => {
    assert.deepEqual(styledRegistries(undefined, plain), { '@remixcn': styledRegistryUrl })
    assert.deepEqual(styledRegistries({ '@remixcn': plain, '@acme': 'https://acme.test/{name}.json' }, plain), {
      '@remixcn': styledRegistryUrl,
      '@acme': 'https://acme.test/{name}.json',
    })
    let mirror = { '@remixcn': 'https://mirror.test/{style}/{name}.json' }
    assert.deepEqual(styledRegistries(mirror, plain), mirror)
  })

  it('refuses a mirror that serves one style', () => {
    let error = failure(() => styledRegistries({ '@remixcn': 'https://mirror.test/{name}.json' }, plain))
    assert.equal(error.code, 'PROJECT')
    assert.match(error.message, /Put \{style\} in its URL/)
  })
})

describe('presetCommands', () => {
  it('gives the commands Get Code shows, each for a code the parser reads', () => {
    let code = encodePreset(preset({ style: 'luma' }))
    assert.ok(parsePresetCode(code).ok)
    assert.deepEqual(presetCommands(code), {
      init: `init --preset ${code}`,
      apply: {
        full: `apply --preset ${code}`,
        theme: `apply --preset ${code} --only theme`,
        font: `apply --preset ${code} --only font`,
      },
    })
  })
})
