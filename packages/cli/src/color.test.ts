import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { contrastRatio, paintedContrast, parseColor } from './color.ts'

function assertClose(actual: number, expected: number, message?: string) {
  assert.ok(Math.abs(actual - expected) < 0.005, `${message ?? ''} expected ${expected}, got ${actual}`)
}

describe('parseColor', () => {
  it('converts oklch() to sRGB', () => {
    let white = parseColor('oklch(1 0 0)')
    let red = parseColor('oklch(0.62796 0.25768 29.2339)')

    for (let channel of [white.r, white.g, white.b, red.r]) assertClose(channel, 1)
    assertClose(red.g, 0)
    assertClose(red.b, 0)
    assert.equal(white.alpha, 1)
  })

  it('reads percentages and alpha', () => {
    let color = parseColor('oklch(100% 0 0 / 10%)')

    assertClose(color.r, 1)
    assert.equal(color.alpha, 0.1)
    assert.equal(parseColor('oklch(1 0 0 / 0.15)').alpha, 0.15)
  })

  it('rejects colors it cannot measure', () => {
    assert.throws(() => parseColor('rebeccapurple'), /oklch/)
  })
})

describe('contrastRatio', () => {
  let white = parseColor('oklch(1 0 0)')
  let black = parseColor('oklch(0 0 0)')

  it('measures WCAG contrast between two colors', () => {
    assertClose(contrastRatio(black, white), 21)
    assertClose(contrastRatio(white, black), 21)
    assertClose(contrastRatio(white, white), 1)
    // A gray's oklch lightness is the cube root of its luminance: 0.5³ = 0.125.
    assertClose(contrastRatio(parseColor('oklch(0.5 0 0)'), white), 1.05 / 0.175)
  })

  it('blends a translucent foreground over the background first', () => {
    assertClose(contrastRatio(parseColor('oklch(1 0 0 / 0%)'), black), 1)
    assertClose(contrastRatio(parseColor('oklch(1 0 0 / 100%)'), black), 21)
  })
})

describe('paintedContrast', () => {
  let white = parseColor('oklch(1 0 0)')
  let black = parseColor('oklch(0 0 0)')

  it('keeps colors that are whole bytes as they are', () => {
    assertClose(paintedContrast(black, white), 21)
    assertClose(paintedContrast(white, black), 21)
  })

  it('takes the worst byte on each side, at or below the contrast Chromium paints', () => {
    let text = parseColor('oklch(0.243 0.019 200.873)')
    let fill = parseColor('oklch(0.609 0.126 221.723)')
    let chromium = contrastRatio(
      { r: 21 / 255, g: 35 / 255, b: 36 / 255, alpha: 1 },
      { r: 0, g: 146 / 255, b: 184 / 255, alpha: 1 },
    )

    assert.ok(contrastRatio(text, fill) > 4.5)
    assertClose(chromium, 4.472)
    assert.ok(paintedContrast(text, fill) <= chromium)
    assert.ok(paintedContrast(fill, text) <= chromium)
  })

  it('blends a translucent foreground before it rounds', () => {
    assertClose(paintedContrast(parseColor('oklch(1 0 0 / 0%)'), black), 1)
  })
})
