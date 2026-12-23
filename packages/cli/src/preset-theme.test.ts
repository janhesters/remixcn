import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { contrastRatio, parseColor, readOklch } from './color.ts'
import type { Rgba } from './color.ts'
import { baseColorOptions, defaultPreset, menuAccentOptions, stylePresets, themesForBaseColor } from './preset.ts'
import type { PresetConfig } from './preset.ts'
import {
  contrastRules,
  earlierPresetStyleSheets,
  presetStyleSheet,
  resolvePreset,
  shadcnTokens,
  surfaceLayers,
  surfaceName,
} from './preset-theme.ts'

const shadcn = JSON.parse(readFileSync(new URL('../../../test/fixtures/presets/shadcn.json', import.meta.url), 'utf8'))
const schemes = ['light', 'dark'] as const

type Layers = { color: string; opacity: number }[]

const layersOf = (surface: string | Layers): Layers =>
  typeof surface === 'string' ? [{ color: surface, opacity: 1 }] : surface

/** A surface's layers composited bottom first, the bottom one opaque, each rounded to the nearest byte when `bytes` asks, as Chromium paints them. */
function composite(surface: string | Layers, bytes: (color: Rgba) => Rgba = (color) => color): Rgba {
  let layers = layersOf(surface)
  let painted: Rgba = { r: 0, g: 0, b: 0, alpha: 1 }
  for (let [index, { color, opacity }] of layers.entries()) {
    let top = parseColor(color)
    let alpha = index === 0 ? 1 : top.alpha * opacity
    painted = bytes({
      r: top.r * alpha + painted.r * (1 - alpha),
      g: top.g * alpha + painted.g * (1 - alpha),
      b: top.b * alpha + painted.b * (1 - alpha),
      alpha: 1,
    })
  }
  return painted
}

const toBytes = ({ r, g, b }: Rgba): Rgba => ({
  r: Math.round(r * 255) / 255,
  g: Math.round(g * 255) / 255,
  b: Math.round(b * 255) / 255,
  alpha: 1,
})

/** Contrast in the 8-bit sRGB a browser paints, each layer rounded to the nearest byte, as Chromium paints them. */
function paintedRatio(color: string, surface: string | Layers) {
  let layers = layersOf(surface)
  return contrastRatio(composite([...layers, { color, opacity: 1 }], toBytes), composite(layers, toBytes))
}

/** Contrast of the exact colors, a translucent surface composited first. */
const exactRatio = (color: string, surface: string | Layers) =>
  contrastRatio(composite([...layersOf(surface), { color, opacity: 1 }]), composite(surface))

/** A card's footer: half the muted color over the card, as `card.footer()` paints it. */
const footerOf = (tokens: Record<string, string>): Layers => [
  { color: tokens.card, opacity: 1 },
  { color: tokens.muted, opacity: 0.5 },
]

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

  it("resolves to shadcn's tokens for every palette, and keeps RemixCN's contrast contract under more contrast, naming each change", () => {
    let checked = 0
    for (let config of palettes()) {
      let resolved = resolvePreset(config)
      let upstream = shadcnTokens(config)

      for (let scheme of schemes) {
        let tokens = resolved.contrast[scheme]
        for (let { token, against, minimum } of contrastRules) {
          for (let surface of against) {
            let layers = surfaceLayers(tokens, surface)
            let ratio = Math.min(exactRatio(tokens[token], layers), paintedRatio(tokens[token], layers))
            let on = surfaceName(surface)
            assert.ok(ratio >= minimum, `${JSON.stringify(config)} ${scheme} --${token} on ${on}: ${ratio}`)
          }
        }

        let changed = resolved.adjustments.filter((adjustment) => adjustment.scheme === scheme)
        let { radius: _radius, ...expected } = upstream[scheme]
        assert.deepEqual(resolved.tokens[scheme], expected, `${JSON.stringify(config)} ${scheme}`)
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

    let { contrast } = resolvePreset({ ...defaultPreset, theme: 'cyan', chartColor: 'cyan' })
    let ratio = paintedRatio(contrast.light['sidebar-primary-foreground'], contrast.light['sidebar-primary'])
    assert.ok(ratio >= 4.5, `${ratio}`)
  })

  it("paints Button's and Badge's link text at 4.5:1 or more under more contrast on the page, on cards and on their footers, and keeps filled primary controls readable at rest and on hover", () => {
    // Regression: Dark Blue's link text painted at 2.62:1 on cards and 3.00:1 on the page; https://github.com/janhesters/remixcn/issues/1026
    let upstream = shadcnTokens({ ...defaultPreset, theme: 'blue', chartColor: 'blue' }).dark
    assert.ok(paintedRatio(upstream.primary, upstream.card) < 3)
    // Regression: light Yellow's link text painted at 4.27:1 on a Taupe card's footer; https://github.com/janhesters/remixcn/issues/1421
    let taupe = resolvePreset({ ...defaultPreset, baseColor: 'taupe', theme: 'yellow', chartColor: 'yellow' }).contrast
    assert.ok(paintedRatio('oklch(0.564 0.199 91.936)', footerOf(taupe.light)) < 4.3)

    let blue = 0
    let footers = 0
    for (let config of palettes()) {
      let { contrast } = resolvePreset(config)
      for (let scheme of schemes) {
        let { primary, background, card, 'primary-foreground': foreground } = contrast[scheme]
        let hover = (surface: string): Layers => [
          { color: surface, opacity: 1 },
          { color: primary, opacity: 0.8 },
        ]
        let pairs: [string, string, string | Layers][] = [
          ['--primary on --background', primary, background],
          ['--primary on --card', primary, card],
          ['--primary on a card footer', primary, footerOf(contrast[scheme])],
          ['--primary-foreground on --primary', foreground, primary],
          ['--primary-foreground on the hover fill on --background', foreground, hover(background)],
          ['--primary-foreground on the hover fill on --card', foreground, hover(card)],
        ]
        for (let [pair, color, surface] of pairs) {
          let ratio = paintedRatio(color, surface)
          assert.ok(
            ratio >= 4.5,
            `${config.baseColor}/${config.theme} ${config.menuAccent} ${scheme} ${pair}: ${ratio}`,
          )
        }
        if (config.theme === 'blue' && scheme === 'dark') blue++
        footers++
      }
    }
    assert.equal(blue, 2 * 7)
    assert.equal(footers, 2 * 2 * 7 * 18)
  })

  it('keeps a filled control’s text on its side, light or dark, where a darker or lighter primary allows it', () => {
    // Regression: Dark Blue's filled button text read 3.30:1 on its hover fill after the primary turned lighter; https://github.com/janhesters/remixcn/pull/1419
    let light = resolvePreset({ ...defaultPreset, theme: 'amber', chartColor: 'amber' }).contrast.light
    assert.ok(readOklch(light['primary-foreground']).l > 0.9, light['primary-foreground'])

    let dark = resolvePreset({ ...defaultPreset, theme: 'blue', chartColor: 'blue' }).contrast.dark
    assert.ok(readOklch(dark['primary-foreground']).l < 0.2, dark['primary-foreground'])
  })

  it('recognizes the preset.css an earlier contract wrote, so an install still replaces its own output', () => {
    let config: PresetConfig = { ...defaultPreset, theme: 'blue', chartColor: 'blue' }
    let resolved = resolvePreset(config)
    let earlier = earlierPresetStyleSheets(resolved)

    assert.equal(earlier.length, 3)
    assert.ok(earlier[0]!.includes(`--primary: light-dark(${resolved.contrast.light.primary}, `))
    assert.ok(earlier[0]!.startsWith('@layer base {'))
    assert.ok(earlier.slice(1).every((sheet) => sheet.includes('oklch(0.492 0.199 265.638)')))
    assert.ok(earlier.every((sheet) => !sheet.includes('prefers-contrast')))
    let unchanged = earlierPresetStyleSheets(resolvePreset(defaultPreset))
    assert.equal(unchanged.length, 2, 'a preset the link text rules leave alone has its layered and unlayered sheets')
    assert.ok(unchanged[0]!.startsWith('@layer base {'))
    assert.ok(unchanged[1]!.startsWith(':root {'))
  })

  it('recognizes the preset.css from before link text had to read on card footers, and keeps every earlier one', () => {
    for (let [theme, beforeFooters] of [
      ['lime', 'oklch(0.546 0.238 128.85)'],
      ['yellow', 'oklch(0.564 0.199 91.936)'],
    ] as const) {
      let resolved = resolvePreset({ ...defaultPreset, baseColor: 'taupe', theme, chartColor: theme })
      let earlier = earlierPresetStyleSheets(resolved)

      assert.ok(!presetStyleSheet(resolved).includes(beforeFooters), theme)
      assert.equal(earlier.length, 4, theme)
      assert.ok(!earlier[0]!.includes(beforeFooters), theme)
      assert.ok(earlier[1]!.includes(`--primary: light-dark(${beforeFooters}, `), theme)
      assert.ok(earlier[1]!.startsWith('@layer base {'), theme)
      assert.ok(earlier[3]!.startsWith(':root {'), theme)
    }
  })

  it("strengthens the default preset's tokens only where RemixCN's theme does", () => {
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
        let tokens = resolved.contrast[scheme]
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
