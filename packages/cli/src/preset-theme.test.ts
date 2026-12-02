import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { contrastRatio, parseColor } from './color.ts'
import type { Rgba } from './color.ts'
import { baseColorOptions, defaultPreset, menuAccentOptions, stylePresets, themesForBaseColor } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import { contrastRules, resolvePreset, shadcnTokens } from './preset-theme.ts'

const shadcn = JSON.parse(readFileSync(new URL('../../../test/fixtures/presets/shadcn.json', import.meta.url), 'utf8'))
const schemes = ['light', 'dark'] as const

/** Contrast in the 8-bit sRGB a browser paints, each channel rounded to the nearest byte, as Chromium paints them. */
function paintedRatio(color: string, surface: string) {
  let bytes = ({ r, g, b }: Rgba): Rgba => ({
    r: Math.round(r * 255) / 255,
    g: Math.round(g * 255) / 255,
    b: Math.round(b * 255) / 255,
    alpha: 1,
  })
  let [top, bottom] = [parseColor(color), bytes(parseColor(surface))]
  let blended = {
    r: top.r * top.alpha + bottom.r * (1 - top.alpha),
    g: top.g * top.alpha + bottom.g * (1 - top.alpha),
    b: top.b * top.alpha + bottom.b * (1 - top.alpha),
    alpha: 1,
  }
  return contrastRatio(bytes(blended), bottom)
}

/** Every base gray with every theme it offers, with either menu accent: each palette a preset can resolve. */
function* palettes(): Generator<PresetConfig> {
  for (let { value: baseColor } of baseColorOptions) {
    for (let theme of themesForBaseColor(baseColor)) {
      for (let { value: menuAccent } of menuAccentOptions) {
        yield { ...defaultPreset, baseColor, theme, chartColor: theme, menuAccent }
      }
    }
  }
}

describe('preset themes', () => {
  it("merges the palettes into shadcn's light and dark tokens", () => {
    assert.equal(shadcn.themes.length, 40)
    for (let { config, light, dark } of shadcn.themes) {
      assert.deepEqual(shadcnTokens(config), { light, dark }, JSON.stringify(config))
    }
  })

  it('takes the charts from the chart color and everything else from the theme', () => {
    let blue = shadcnTokens({ ...defaultPreset, theme: 'blue', chartColor: 'blue' })
    let emerald = shadcnTokens({ ...defaultPreset, theme: 'blue', chartColor: 'emerald' })
    let charts = shadcnTokens({ ...defaultPreset, theme: 'emerald', chartColor: 'emerald' })

    for (let scheme of schemes) {
      for (let [token, value] of Object.entries(emerald[scheme])) {
        let expected = token.startsWith('chart-') ? charts[scheme][token] : blue[scheme][token]
        assert.equal(value, expected, `${scheme} ${token}`)
      }
    }
  })

  it("keeps RemixCN's contrast contract in both schemes for every palette, and names each change", () => {
    let checked = 0
    for (let config of palettes()) {
      let resolved = resolvePreset(config)
      let upstream = shadcnTokens(config)

      for (let scheme of schemes) {
        let tokens = resolved.tokens[scheme]
        for (let { token, against, minimum } of contrastRules) {
          for (let surface of against) {
            let exact = contrastRatio(parseColor(tokens[token]), parseColor(tokens[surface]))
            let painted = paintedRatio(tokens[token], tokens[surface])
            let ratio = Math.min(exact, painted)
            assert.ok(ratio >= minimum, `${JSON.stringify(config)} ${scheme} --${token} on --${surface}: ${ratio}`)
          }
        }

        let changed = resolved.adjustments.filter((adjustment) => adjustment.scheme === scheme)
        let { radius: _radius, ...expected } = upstream[scheme]
        for (let { token, from, to } of changed) {
          assert.equal(expected[token], from, `${scheme} ${token}`)
          expected[token] = to
        }
        assert.deepEqual(tokens, expected, `${JSON.stringify(config)} ${scheme}`)
        checked++
      }
    }
    assert.equal(checked, 2 * 2 * 7 * 18)
  })

  it('keeps the contrast contract once the colors are painted in 8-bit sRGB', () => {
    // Regression: Chromium painted the Cyan sidebar primary text at 4.472:1 while the exact colors measured 4.505:1; https://github.com/janhesters/remixcn/pull/271#pullrequestreview-6154688810
    assert.ok(paintedRatio('oklch(0.243 0.019 200.873)', 'oklch(0.609 0.126 221.723)') < 4.5)

    let { tokens } = resolvePreset({ ...defaultPreset, theme: 'cyan', chartColor: 'cyan' })
    let ratio = paintedRatio(tokens.light['sidebar-primary-foreground'], tokens.light['sidebar-primary'])
    assert.ok(ratio >= 4.5, `${ratio}`)
  })

  it("changes the default preset's tokens only where RemixCN's theme already does", () => {
    let changed = resolvePreset(defaultPreset).adjustments.map(({ scheme, token }) => `${scheme} ${token}`)

    assert.deepEqual(changed.sort(), [
      'dark input',
      'light destructive',
      'light input',
      'light muted-foreground',
      'light ring',
      'light sidebar-ring',
    ])
  })

  it('keeps a bold accent on the primary color after contrast changes', () => {
    for (let config of palettes()) {
      if (config.menuAccent !== 'bold') continue
      let resolved = resolvePreset(config)
      for (let scheme of schemes) {
        let tokens = resolved.tokens[scheme]
        assert.equal(tokens.accent, tokens.primary, `${config.theme} ${scheme}`)
        assert.equal(tokens['accent-foreground'], tokens['primary-foreground'], `${config.theme} ${scheme}`)
      }
    }
  })

  it('resolves the heading font from the body font unless it names its own', () => {
    let inherit = resolvePreset(defaultPreset)
    assert.equal(inherit.fonts.headingInherits, true)
    assert.deepEqual(inherit.tokens.shared, {
      radius: '0.625rem',
      'font-sans': "'Inter Variable', sans-serif",
      'font-heading': 'var(--font-sans)',
    })

    let mono = resolvePreset({ ...defaultPreset, font: 'jetbrains-mono' })
    assert.equal(mono.tokens.shared['font-mono'], "'JetBrains Mono Variable', monospace")
    assert.equal(mono.tokens.shared['font-heading'], 'var(--font-mono)')

    let sera = resolvePreset(stylePresets[6].config)
    assert.equal(sera.fonts.body.value, 'noto-sans')
    assert.equal(sera.fonts.heading.value, 'playfair-display')
    assert.equal(sera.tokens.shared['font-heading'], "'Playfair Display Variable', serif")
  })

  it('resolves the radius a style allows', () => {
    let size = (config: PresetConfig) => resolvePreset(config).tokens.shared.radius

    assert.equal(size({ ...defaultPreset, radius: 'large' }), '0.875rem')
    assert.equal(size({ ...defaultPreset, radius: 'small' }), '0.45rem')
    assert.equal(size({ ...defaultPreset, style: 'lyra', radius: 'large' }), '0')
    assert.equal(size(stylePresets[6].config), '0')
    assert.equal(size({ ...defaultPreset, style: 'rhea', radius: 'large' }), '0.625rem')
    assert.equal(resolvePreset({ ...defaultPreset, style: 'lyra' }).radius, 'none')
  })

  it("names the style, icon library and menu each preset's files use", () => {
    let resolved = resolvePreset({ ...stylePresets[2].config, menuColor: 'inverted-translucent' })

    assert.equal(resolved.style.label, 'Maia')
    assert.equal(resolved.iconLibrary.label, 'HugeIcons')
    assert.deepEqual(
      { color: resolved.menu.color, surface: resolved.menu.surface, accent: resolved.menu.accent },
      { color: 'inverted', surface: 'translucent', accent: 'subtle' },
    )
  })
})
