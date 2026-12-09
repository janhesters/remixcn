import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { contrastRatio } from './color.ts'
import { baseColorOptions, defaultPreset, menuAccentOptions, themesForBaseColor } from './preset.ts'
import { contrastRules, presetStyleSheet, resolvePreset } from './preset-theme.ts'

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

  return (color: string, surface: string) => {
    context.clearRect(0, 0, 1, 1)
    paint(surface)
    let background = read()
    paint(color)
    return contrastRatio(read(), background)
  }
}

describe('preset themes as the browser paints them', () => {
  it("keep RemixCN's contrast contract for every palette in both schemes", () => {
    let measure = painter()
    let misses: string[] = []
    let checked = 0

    for (let { value: baseColor } of baseColorOptions) {
      for (let theme of themesForBaseColor(baseColor)) {
        for (let { value: menuAccent } of menuAccentOptions) {
          let { tokens } = resolvePreset({ ...defaultPreset, baseColor, theme, chartColor: theme, menuAccent })
          for (let scheme of ['light', 'dark'] as const) {
            for (let { token, against, minimum } of contrastRules) {
              for (let surface of against) {
                let ratio = measure(tokens[scheme][token], tokens[scheme][surface])
                if (ratio < minimum)
                  misses.push(`${baseColor}/${theme} ${menuAccent} ${scheme} --${token} on --${surface}: ${ratio}`)
                checked++
              }
            }
          }
        }
      }
    }

    assert.deepEqual(misses, [])
    assert.ok(checked > 10_000, `${checked} pairs`)
  })

  it('paints the Cyan sidebar primary text at 4.5:1 or more', () => {
    // Regression: Chromium painted it at 4.472:1 while the exact colors measured 4.505:1; https://github.com/janhesters/remixcn/pull/271#pullrequestreview-6154688810
    let { tokens } = resolvePreset({ ...defaultPreset, theme: 'cyan', chartColor: 'cyan' })
    let ratio = painter()(tokens.light['sidebar-primary-foreground'], tokens.light['sidebar-primary'])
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
