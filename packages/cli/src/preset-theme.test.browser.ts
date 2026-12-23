import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { contrastRatio } from './color.ts'
import { baseColorOptions, defaultPreset, menuAccentOptions, themesForBaseColor } from './preset.ts'
import { contrastRules, presetStyleSheet, resolvePreset, surfaceLayers, surfaceName } from './preset-theme.ts'

type Layers = { color: string; opacity: number }[]

/** Paints a color over a surface on a canvas, as the browser composites it, and returns both as sRGB bytes. */
function painter() {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let paint = (color: string) => {
    context.fillStyle = '#010203'
    context.fillStyle = color
    if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
    context.fillRect(0, 0, 1, 1)
  }
  let read = () => {
    let [r, g, b] = context.getImageData(0, 0, 1, 1).data
    return { r: r / 255, g: g / 255, b: b / 255, alpha: 1 }
  }

  return (color: string, surface: string | Layers) => {
    context.clearRect(0, 0, 1, 1)
    for (let layer of typeof surface === 'string' ? [{ color: surface, opacity: 1 }] : surface) {
      context.globalAlpha = layer.opacity
      paint(layer.color)
    }
    context.globalAlpha = 1
    let background = read()
    paint(color)
    return contrastRatio(read(), background)
  }
}

describe('preset themes as the browser paints them', () => {
  it("keep RemixCN's contrast contract under more contrast for every palette in both schemes", () => {
    let measure = painter()
    let misses: string[] = []
    let checked = 0

    for (let { value: baseColor } of baseColorOptions) {
      for (let theme of themesForBaseColor(baseColor)) {
        for (let { value: menuAccent } of menuAccentOptions) {
          let { contrast } = resolvePreset({ ...defaultPreset, baseColor, theme, chartColor: theme, menuAccent })
          for (let scheme of ['light', 'dark'] as const) {
            for (let { token, against, minimum } of contrastRules) {
              for (let surface of against) {
                let ratio = measure(contrast[scheme][token], surfaceLayers(contrast[scheme], surface))
                if (ratio < minimum)
                  misses.push(
                    `${baseColor}/${theme} ${menuAccent} ${scheme} --${token} on ${surfaceName(surface)}: ${ratio}`,
                  )
                checked++
              }
            }
          }
        }
      }
    }

    assert.equal(misses.slice(0, 8).join(' | ') + ` (${misses.length})`, ' (0)')
    assert.ok(checked > 10_000, `${checked} pairs`)
  })

  it("paints Dark Blue's link text at 4.5:1 or more under more contrast on the page and on cards on every base gray, and its filled controls' text at rest and on hover", () => {
    // Regression: Dark Blue's link text painted at 2.62:1 on cards and 3.00:1 on the page; https://github.com/janhesters/remixcn/issues/1026
    let measure = painter()
    let misses: string[] = []
    let checked = 0

    for (let { value: baseColor } of baseColorOptions) {
      for (let { value: menuAccent } of menuAccentOptions) {
        let dark = resolvePreset({ ...defaultPreset, baseColor, theme: 'blue', chartColor: 'blue', menuAccent })
          .contrast.dark
        let hover = (surface: string): Layers => [
          { color: dark[surface], opacity: 1 },
          { color: dark.primary, opacity: 0.8 },
        ]
        let pairs: [string, string, string | Layers][] = [
          ['--primary on --background', dark.primary, dark.background],
          ['--primary on --card', dark.primary, dark.card],
          ['--primary-foreground on --primary', dark['primary-foreground'], dark.primary],
          ['--primary-foreground on the hover fill on --background', dark['primary-foreground'], hover('background')],
          ['--primary-foreground on the hover fill on --card', dark['primary-foreground'], hover('card')],
        ]
        for (let [pair, color, surface] of pairs) {
          let ratio = measure(color, surface)
          if (ratio < 4.5) misses.push(`${baseColor} ${menuAccent} ${pair}: ${ratio}`)
          checked++
        }
      }
    }

    assert.equal(misses.slice(0, 8).join(' | ') + ` (${misses.length})`, ' (0)')
    assert.equal(checked, 7 * 2 * 5)
  })

  it('paints link text at 4.5:1 or more under more contrast on card footers for every palette in both schemes and with both menu accents', () => {
    // Regression: light Lime's and Yellow's link text painted at 4.27:1 to 4.34:1 on a card's footer; https://github.com/janhesters/remixcn/issues/1421
    let measure = painter()
    let misses: string[] = []
    let checked = 0

    for (let { value: baseColor } of baseColorOptions) {
      for (let theme of themesForBaseColor(baseColor)) {
        for (let { value: menuAccent } of menuAccentOptions) {
          let { contrast } = resolvePreset({ ...defaultPreset, baseColor, theme, chartColor: theme, menuAccent })
          for (let scheme of ['light', 'dark'] as const) {
            let { primary, card, muted } = contrast[scheme]
            // The footer's own declaration, in registry/lib/card-mixin.ts.
            let footer = `color-mix(in oklab, ${muted} 50%, transparent)`
            let ratio = measure(primary, [
              { color: card, opacity: 1 },
              { color: footer, opacity: 1 },
            ])
            if (ratio < 4.5) misses.push(`${baseColor}/${theme} ${menuAccent} ${scheme}: ${ratio}`)
            checked++
          }
        }
      }
    }

    assert.equal(misses.slice(0, 8).join(' | ') + ` (${misses.length})`, ' (0)')
    assert.equal(checked, 2 * 2 * 7 * 18)
  })

  it('paints the Cyan sidebar primary text at 4.5:1 or more under more contrast', () => {
    // Regression: Chromium painted it at 4.472:1 while the exact colors measured 4.505:1; https://github.com/janhesters/remixcn/pull/271#pullrequestreview-6154688810
    let { contrast } = resolvePreset({ ...defaultPreset, theme: 'cyan', chartColor: 'cyan' })
    let ratio = painter()(contrast.light['sidebar-primary-foreground'], contrast.light['sidebar-primary'])
    assert.ok(ratio >= 4.5, `${ratio}`)
  })
})

describe('an installed preset in the cascade', () => {
  it('lets the app override a token in @layer app, as the Theming guide shows, and overrides the theme', () => {
    let resolved = resolvePreset({ ...defaultPreset, theme: 'violet', chartColor: 'violet', font: 'figtree' })
    let sheets = [
      '@layer base, rmx, app;\n@layer base {\n  :root {\n    --primary: oklch(0.1 0 0);\n    --radius: 1rem;\n  }\n}',
      presetStyleSheet(resolved),
      '@layer app {\n  :root {\n    --primary: oklch(0.45 0.2 264);\n  }\n}',
    ].map((text) => {
      let style = document.createElement('style')
      style.textContent = text
      document.head.append(style)
      return style
    })
    try {
      let root = getComputedStyle(document.documentElement)
      assert.equal(root.getPropertyValue('--primary').trim(), 'oklch(0.45 0.2 264)')
      assert.equal(root.getPropertyValue('--radius').trim(), resolved.tokens.shared.radius)
      assert.match(root.getPropertyValue('--font-sans'), /Figtree/)
    } finally {
      for (let style of sheets) style.remove()
    }
  })
})
