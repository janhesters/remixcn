import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  baseColorOptions,
  defaultPreset,
  encodePreset,
  fontOptions,
  iconLibraryOptions,
  legacyChartColors,
  menuAccentOptions,
  menuColorOptions,
  parsePresetCode,
  parsePresetSearchParams,
  parsePresetText,
  presetCodeValues,
  presetFields,
  presetFromSearchParams,
  radiusOptions,
  stylePresets,
  styleOptions,
  themeOptions,
  themesForBaseColor,
  updatePreset,
} from './preset.ts'
import type { PresetConfig, PresetField, PresetResult } from './preset.ts'
import { findScriptImports } from './source.ts'

const shadcn = JSON.parse(readFileSync(new URL('../../../test/fixtures/presets/shadcn.json', import.meta.url), 'utf8'))

const params = (query: string) => new URLSearchParams(query)

function config(result: PresetResult): PresetConfig {
  assert.ok(result.ok, result.ok ? '' : result.failure.message)
  return result.config
}

function failure(result: PresetResult) {
  assert.ok(!result.ok, `expected a failure, got ${JSON.stringify(result)}`)
  return result.failure
}

/** The default preset with one field changed. A base gray named anywhere becomes the base, theme and chart color. */
function withValue(field: PresetField, value: string): PresetConfig {
  let grays: string[] = baseColorOptions.map((option) => option.value)
  let changed = { ...defaultPreset, [field]: value } as PresetConfig
  if (['baseColor', 'theme', 'chartColor'].includes(field) && grays.includes(value)) {
    return { ...changed, baseColor: value, theme: value, chartColor: value } as PresetConfig
  }
  return changed
}

describe('presets', () => {
  it("offers every picker's choices in shadcn/create's order and words", () => {
    let pickers = shadcn.pickers
    let plain = (options: readonly { value: string; label: string }[]) =>
      options.map(({ value, label }) => ({ value, label }))

    assert.deepEqual(
      styleOptions.map(({ value, label, description }) => ({ value, label, description })),
      pickers.style,
    )
    assert.deepEqual(plain(baseColorOptions), pickers.baseColor)
    assert.deepEqual(plain(themeOptions), pickers.theme)
    assert.deepEqual(
      fontOptions.map(({ value, label, type, family, variable }) => ({ value, label, type, family, variable })),
      pickers.font,
    )
    assert.deepEqual(plain(iconLibraryOptions), pickers.iconLibrary)
    assert.deepEqual(
      radiusOptions.map(({ value, label, size }) => ({ value, label, size: size ?? '' })),
      pickers.radius,
    )
    assert.deepEqual(
      menuColorOptions.map(({ value, label }) => ({ value, label })),
      pickers.menuColor,
    )
    assert.deepEqual(plain(menuAccentOptions), pickers.menuAccent)
    for (let { value } of baseColorOptions) {
      assert.deepEqual(themesForBaseColor(value), pickers.themesForBaseColor[value], value)
    }
  })

  it("keeps shadcn's code order, defaults and style presets", () => {
    let codes = shadcn.codes

    assert.deepEqual(presetCodeValues, {
      style: codes.styles,
      baseColor: codes.baseColors,
      theme: codes.themes,
      iconLibrary: codes.iconLibraries,
      font: codes.fonts,
      radius: codes.radii,
      menuAccent: codes.menuAccents,
      menuColor: codes.menuColors,
    })
    assert.deepEqual(codes.chartColors, codes.themes)
    assert.deepEqual(codes.fontHeadings, ['inherit', ...codes.fonts])
    assert.deepEqual(legacyChartColors, codes.v1ChartColors)
    assert.deepEqual(defaultPreset, codes.defaults)
    assert.equal(encodePreset(defaultPreset), 'b0')
    assert.deepEqual(
      stylePresets.map(({ title, description, config }) => ({ title, description, ...config, rtl: false })),
      Object.values(shadcn.presets).map((preset) => ({ ...(preset as object) })),
    )
  })

  it("writes shadcn's codes and reads them back unchanged", () => {
    for (let { config: upstream, code } of shadcn.encoded) {
      assert.equal(encodePreset(upstream), code, JSON.stringify(upstream))
      assert.deepEqual(config(parsePresetCode(code)), upstream, code)
    }
  })

  it('round-trips all eight styles and every choice of every field', () => {
    assert.deepEqual(
      stylePresets.map(({ config }) => config.style),
      ['nova', 'vega', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea'],
    )
    for (let preset of stylePresets) {
      let result = parsePresetCode(encodePreset(preset.config))
      assert.deepEqual(config(result), preset.config, preset.title)
      assert.deepEqual(result.ok && result.adjustments, [], preset.title)
    }

    let choices: Record<PresetField, readonly { value: string }[]> = {
      style: styleOptions,
      baseColor: baseColorOptions,
      theme: themeOptions,
      chartColor: themeOptions,
      iconLibrary: iconLibraryOptions,
      font: fontOptions.filter(({ value }) => value !== defaultPreset.font),
      fontHeading: [{ value: 'inherit' }, ...fontOptions.filter(({ value }) => value !== defaultPreset.font)],
      radius: radiusOptions,
      menuColor: menuColorOptions,
      menuAccent: menuAccentOptions,
    }
    for (let field of presetFields) {
      for (let { value } of choices[field]) {
        let preset = withValue(field, value)
        let code = encodePreset(preset)
        assert.deepEqual(config(parsePresetCode(code)), preset, `${field} ${value}`)
        assert.deepEqual(config(parsePresetText(code)), preset, `${field} ${value} as text`)
        assert.deepEqual(
          config(parsePresetSearchParams(params(`preset=${code}`))),
          preset,
          `${field} ${value} in a URL`,
        )
        assert.deepEqual(
          config(parsePresetSearchParams(new URLSearchParams(preset as unknown as Record<string, string>))),
          preset,
          `${field} ${value} as URL fields`,
        )
      }
    }
  })

  it("reads shadcn's version a codes with the chart color their palette had", () => {
    let legacy = Object.fromEntries(
      shadcn.legacy.map(({ code, config }: { code: string; config: object }) => [code, config]),
    )

    assert.deepEqual(config(parsePresetCode('a0')), { ...legacy.a0, chartColor: 'blue' })
    assert.deepEqual(config(parsePresetCode('a1')), { ...legacy.a1, chartColor: 'blue' })
    assert.deepEqual(config(parsePresetCode('aIRvSC')), { ...legacy.aIRvSC, chartColor: 'lime' })
    assert.deepEqual(config(parsePresetCode('awL8QW8')), { ...legacy.awL8QW8, chartColor: 'emerald' })
    assert.equal(config(parsePresetSearchParams(params('preset=a0&chartColor=emerald'))).chartColor, 'emerald')

    let explicit = config(parsePresetSearchParams(params('preset=a0&fontHeading=playfair-display&chartColor=emerald')))
    assert.equal(explicit.fontHeading, 'playfair-display')
    assert.equal(explicit.chartColor, 'emerald')
  })

  it('stores a heading font that matches the body font as inherit', () => {
    let code = encodePreset({ ...defaultPreset, font: 'lora', fontHeading: 'lora' })
    let result = parsePresetCode(code)

    assert.equal(config(result).fontHeading, 'inherit')
    assert.deepEqual(result.ok && result.adjustments.map(({ field, from, to }) => ({ field, from, to })), [
      { field: 'fontHeading', from: 'lora', to: 'inherit' },
    ])
    assert.equal(config(parsePresetSearchParams(params('font=lora&fontHeading=lora'))).fontHeading, 'inherit')
    assert.equal(config(updatePreset(defaultPreset, { fontHeading: 'inter' })).fontHeading, 'inherit')
    assert.equal(config(updatePreset(defaultPreset, { fontHeading: 'lora' })).fontHeading, 'lora')
  })

  it('refuses a theme or chart color its base gray does not offer, and moves it when a picker changes the gray', () => {
    let stoneOnNeutral = encodePreset({ ...defaultPreset, theme: 'stone', chartColor: 'stone' })

    assert.deepEqual(failure(parsePresetCode(stoneOnNeutral)), {
      kind: 'incompatible-value',
      field: 'theme',
      value: 'stone',
      baseColor: 'neutral',
      message: `theme "stone" isn't available with base color "neutral": only its own gray or a color is.`,
    })
    assert.equal(failure(parsePresetSearchParams(params('baseColor=stone&theme=neutral'))).kind, 'incompatible-value')
    assert.deepEqual(failure(parsePresetSearchParams(params('theme=neutral&chartColor=stone'))), {
      kind: 'incompatible-value',
      field: 'chartColor',
      value: 'stone',
      baseColor: 'neutral',
      message: `chartColor "stone" isn't available with base color "neutral": only its own gray or a color is.`,
    })

    let colored = { ...defaultPreset, theme: 'blue', chartColor: 'neutral' } as const
    let moved = updatePreset(colored, { baseColor: 'stone' })
    assert.deepEqual(config(moved), { ...colored, baseColor: 'stone', chartColor: 'stone' })
    assert.deepEqual(moved.ok && moved.adjustments.map(({ field, from, to }) => ({ field, from, to })), [
      { field: 'chartColor', from: 'neutral', to: 'stone' },
    ])
    assert.deepEqual(config(updatePreset(defaultPreset, { baseColor: 'taupe' })), {
      ...defaultPreset,
      baseColor: 'taupe',
      theme: 'taupe',
      chartColor: 'taupe',
    })
  })

  it('opens a URL that names only some fields with the defaults its base gray offers, and keeps refusing an explicit conflict', () => {
    for (let { value } of baseColorOptions) {
      assert.deepEqual(
        config(parsePresetSearchParams(params(`baseColor=${value}`))),
        { ...defaultPreset, baseColor: value, theme: value, chartColor: value },
        value,
      )
    }
    assert.deepEqual(config(parsePresetSearchParams(params('baseColor=stone&radius=small&font=lora'))), {
      ...defaultPreset,
      baseColor: 'stone',
      theme: 'stone',
      chartColor: 'stone',
      radius: 'small',
      font: 'lora',
    })
    assert.deepEqual(config(parsePresetSearchParams(params('baseColor=stone&theme=blue'))), {
      ...defaultPreset,
      baseColor: 'stone',
      theme: 'blue',
      chartColor: 'blue',
    })
    assert.equal(config(parsePresetSearchParams(params('baseColor=stone&chartColor=teal'))).theme, 'stone')
    assert.deepEqual(failure(parsePresetSearchParams(params('baseColor=stone&theme=neutral'))), {
      kind: 'incompatible-value',
      field: 'theme',
      value: 'neutral',
      baseColor: 'stone',
      message: `theme "neutral" isn't available with base color "stone": only its own gray or a color is.`,
    })
    assert.deepEqual(
      { ...failure(parsePresetSearchParams(params('baseColor=stone&chartColor=zinc'))), message: '' },
      { kind: 'incompatible-value', field: 'chartColor', value: 'zinc', baseColor: 'stone', message: '' },
    )
    assert.equal(failure(parsePresetSearchParams(params('theme=stone'))).kind, 'incompatible-value')
  })

  it('keeps the current value for a picker change whose field is undefined', () => {
    let lora = { ...defaultPreset, font: 'lora', fontHeading: 'figtree' } as const
    let result = updatePreset(lora, { font: undefined, fontHeading: undefined, radius: 'small' })
    assert.deepEqual(config(result), { ...lora, radius: 'small' })
    assert.equal(result.ok && result.code, encodePreset({ ...lora, radius: 'small' }))
  })

  it('keeps theme and chart color independent', () => {
    let preset = config(parsePresetSearchParams(params('theme=rose&chartColor=teal')))
    assert.equal(preset.theme, 'rose')
    assert.equal(preset.chartColor, 'teal')
    assert.equal(config(updatePreset(preset, { theme: 'violet' })).chartColor, 'teal')
    assert.equal(config(parsePresetSearchParams(params('baseColor=taupe&theme=taupe'))).chartColor, 'taupe')
  })

  it('gives a translucent menu the subtle accent', () => {
    for (let menuColor of ['default-translucent', 'inverted-translucent'] as const) {
      let code = encodePreset({ ...defaultPreset, menuColor, menuAccent: 'bold' })
      let result = parsePresetCode(code)
      assert.deepEqual(config(result), { ...defaultPreset, menuColor, menuAccent: 'subtle' }, menuColor)
      assert.deepEqual(result.ok && result.adjustments.map(({ field, from, to }) => ({ field, from, to })), [
        { field: 'menuAccent', from: 'bold', to: 'subtle' },
      ])
      assert.equal(config(updatePreset({ ...defaultPreset, menuColor }, { menuAccent: 'bold' })).menuAccent, 'subtle')
    }

    let bold = { ...defaultPreset, menuAccent: 'bold' } as const
    assert.equal(config(updatePreset(bold, { menuColor: 'inverted-translucent' })).menuAccent, 'subtle')
    assert.equal(config(updatePreset(bold, { menuColor: 'inverted' })).menuAccent, 'bold')
  })

  it("applies a style's radius when a picker changes it, and keeps a parsed radius as written", () => {
    let large = { ...defaultPreset, radius: 'large' } as const

    assert.equal(config(updatePreset(large, { style: 'lyra' })).radius, 'none')
    assert.equal(config(updatePreset(large, { style: 'sera' })).radius, 'none')
    assert.equal(config(updatePreset(large, { style: 'rhea' })).radius, 'default')
    assert.equal(config(updatePreset(large, { style: 'maia' })).radius, 'large')
    assert.equal(config(parsePresetCode(encodePreset({ ...large, style: 'lyra' }))).radius, 'large')
  })

  it('refuses malformed codes with a typed failure', () => {
    let kinds = (code: string) => failure(parsePresetCode(code)).kind

    for (let code of ['', 'b', 'c123', 'B0', 'b!', 'b 0', 'b1234567890', 'radix-nova', '__proto__', 'bzzzzzzzzz']) {
      assert.equal(kinds(code), 'malformed-code', JSON.stringify(code))
    }
    assert.match(failure(parsePresetCode('aZZZZ')).message, /menuAccent is number 2/)
    assert.equal(failure(parsePresetText('open sesame')).kind, 'malformed-code')
    assert.equal(failure(parsePresetText('  ')).kind, 'empty')
    assert.equal(failure(parsePresetSearchParams(params('preset=radix-nova'))).kind, 'malformed-code')
    assert.equal(failure(parsePresetSearchParams(params('preset='))).kind, 'malformed-code')
  })

  it("reads a code from pasted text or shadcn/create's --preset flag", () => {
    let code = encodePreset(stylePresets[2].config)

    for (let text of [code, ` ${code}\n`, `--preset ${code}`, ` --preset  ${code} `, `--preset=${code}`]) {
      assert.deepEqual(config(parsePresetText(text)), stylePresets[2].config, JSON.stringify(text))
    }
  })

  it('refuses a value outside the catalog as data, without evaluating it', () => {
    for (let [query, field, value] of [
      ['style=new-york', 'style', 'new-york'],
      ['theme=neutral;}body{color:red', 'theme', 'neutral;}body{color:red'],
      ['font=inter%27)%3Balert(1)', 'font', "inter');alert(1)"],
      ['radius=__proto__', 'radius', '__proto__'],
      ['menuColor=constructor', 'menuColor', 'constructor'],
      ['preset=b0&chartColor=chartreuse', 'chartColor', 'chartreuse'],
      ['preset=b0&fontHeading=', 'fontHeading', ''],
    ]) {
      assert.deepEqual(
        { ...failure(parsePresetSearchParams(params(query))), message: '' },
        { kind: 'unknown-value', field, value, message: '' },
        query,
      )
    }
    assert.equal(failure(updatePreset(defaultPreset, { theme: 'red; }' })).kind, 'unknown-value')
  })

  it("names gray, which shadcn's code carries but no picker offers, as unsupported", () => {
    let gray = encodePreset({ ...defaultPreset, baseColor: 'gray', theme: 'gray', chartColor: 'gray' } as never)

    assert.equal(failure(parsePresetCode(gray)).kind, 'unsupported-value')
    assert.deepEqual(
      { ...failure(parsePresetSearchParams(params('baseColor=gray'))), message: '' },
      { kind: 'unsupported-value', field: 'baseColor', value: 'gray', message: '' },
    )
    assert.equal(failure(parsePresetSearchParams(params('preset=b0&chartColor=gray'))).kind, 'unsupported-value')
  })

  it("reads only the preset's URL parameters and ignores the editor's own", () => {
    let query = 'preset=b0&base=radix&item=preview-02&template=next&rtl=true&pointer=true&size=80&custom=true&mode=dark'

    assert.deepEqual(config(parsePresetSearchParams(params(query))), defaultPreset)
    assert.deepEqual(config(parsePresetSearchParams(params('style=lyra&theme=blue&base=aria'))), {
      ...defaultPreset,
      style: 'lyra',
      theme: 'blue',
      chartColor: 'blue',
    })
    assert.deepEqual(config(parsePresetSearchParams(params(''))), defaultPreset)
    assert.equal(
      config(parsePresetSearchParams(params(`preset=${encodePreset(stylePresets[0].config)}&style=lyra`))).style,
      'nova',
    )
  })

  it('keeps the current preset when URL state fails, and says why', () => {
    let current = stylePresets[6].config

    let kept = presetFromSearchParams(params('preset=b0&theme=x&chartColor=x'), current)
    assert.deepEqual(kept.config, current)
    assert.equal(kept.code, encodePreset(current))
    assert.equal(kept.failure?.kind, 'unknown-value')

    // Regression: a valid code beside an out-of-catalog picker value replaced Sera with Nova; https://github.com/janhesters/remixcn/pull/271#pullrequestreview-6154688810
    for (let [query, kind, field] of [
      ['preset=b0&style=new-york', 'unknown-value', 'style'],
      ['preset=b0&theme=gray', 'unsupported-value', 'theme'],
      ['preset=b0&radius=huge&fontHeading=inter', 'unknown-value', 'radius'],
    ]) {
      let rejected = presetFromSearchParams(params(query), current)
      assert.deepEqual(rejected.config, current, query)
      let why = rejected.failure
      assert.ok(why && 'field' in why, query)
      assert.deepEqual([why.kind, why.field], [kind, field], query)
    }

    let first = presetFromSearchParams(params('preset=zzz'))
    assert.deepEqual(first.config, defaultPreset)
    assert.equal(first.failure?.kind, 'malformed-code')

    let read = presetFromSearchParams(params('preset=b0'), current)
    assert.deepEqual(read.config, defaultPreset)
    assert.equal(read.failure, undefined)
  })

  it('runs in the browser: the preset modules import only each other', () => {
    let modules = [
      'preset.ts',
      'preset-theme.ts',
      'preset-palettes.ts',
      'preset-fonts.ts',
      'preset-font-faces.ts',
      'color.ts',
    ]
    for (let file of modules) {
      let imports = findScriptImports(readFileSync(new URL(`./${file}`, import.meta.url), 'utf8'))
      assert.deepEqual(
        imports.filter((specifier) => !modules.map((module) => `./${module}`).includes(specifier)),
        [],
        file,
      )
    }
  })
})
