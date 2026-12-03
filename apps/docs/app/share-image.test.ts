import { readFileSync } from 'node:fs'

import { Resvg } from '@resvg/resvg-js'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readFontMetrics } from './font-metrics.ts'
import { renderShareImage } from './images.ts'
import { balanceText, layoutShareImage, shareImageSvg, wrapText } from './share-image.ts'

const fontFile = (name: string) => new URL(`../fonts/${name}`, import.meta.url)
const fonts = {
  regular: readFontMetrics(readFileSync(fontFile('Geist-Regular.ttf'))),
  semibold: readFontMetrics(readFileSync(fontFile('Geist-SemiBold.ttf'))),
}
const regular = { metrics: fonts.regular, size: 32, letterSpacing: 0 }

/** The width resvg draws `text` at, in Geist at 32 pixels. */
function drawnWidth(text: string, weight: number) {
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="100"><text x="0" y="60" font-family="Geist" font-size="32" font-weight="${weight}">${text}</text></svg>`
  let resvg = new Resvg(svg, {
    font: {
      fontFiles: ['Geist-Regular.ttf', 'Geist-SemiBold.ttf'].map((name) => fontFile(name).pathname),
      loadSystemFonts: false,
      defaultFontFamily: 'Geist',
    },
  })
  return resvg.getBBox()!.width
}

describe('the share image', () => {
  it('never measures text narrower than the renderer draws it, so wrapped lines stay in the frame', () => {
    let samples = [
      'A native button in six variants and eight sizes',
      'Remix 3 UI components: the shadcn/ui catalog',
      'WWWW iiii MMMM llll 0123456789',
    ]
    for (let text of samples) {
      for (let [weight, metrics] of [
        [400, fonts.regular],
        [600, fonts.semibold],
      ] as const) {
        let measured = metrics.measure(text, 32)
        let drawn = drawnWidth(text, weight)
        // The drawn box leaves out the side bearings at both ends, so it's a little narrower than the advances.
        assert.ok(
          drawn <= measured && measured - drawn < drawn * 0.06,
          `${text} at ${weight}: measured ${measured}, drawn ${drawn}`,
        )
      }
    }
  })

  it('wraps at spaces within the width, and ends the last allowed line with an ellipsis', () => {
    let text =
      'A typed data table on Table: sorting, a text filter, pages, selection by row id across pages, controlled state, server results, and loading, error and empty states, without a table engine.'
    let lines = wrapText(text, regular, 600, 3)
    assert.equal(lines.length, 3)
    for (let line of lines) assert.ok(fonts.regular.measure(line, 32) <= 600, line)
    assert.ok(lines[2]!.endsWith('…'))
    assert.equal(lines.slice(0, 2).join(' '), text.slice(0, lines.slice(0, 2).join(' ').length))
    assert.deepEqual(wrapText('Short', regular, 600, 3), ['Short'])
    let word = wrapText('Supercalifragilisticexpialidocious', regular, 200, 4)
    assert.ok(word.length > 1)
    assert.equal(word.join(''), 'Supercalifragilisticexpialidocious')
  })

  it("balances a title's lines, so it doesn't end on a lone word", () => {
    let style = { metrics: fonts.semibold, size: 64, letterSpacing: -0.025 }
    let greedy = wrapText('Button component for Remix V3', style, 896, 2)
    let balanced = balanceText('Button component for Remix V3', style, 896, 2)
    assert.deepEqual(greedy, ['Button component for Remix', 'V3'])
    assert.deepEqual(balanced, ['Button component', 'for Remix V3'])
  })

  it('fits a long title and description into the box, with the full text kept for the metadata', () => {
    let layout = layoutShareImage(
      {
        title: 'Theming Remix 3 UI components: tokens, dark mode and overrides for every page you write',
        description:
          'Change the tokens every component reads, switch between light and dark, and override a style with cascade layers. '.repeat(
            3,
          ),
      },
      fonts,
    )
    assert.ok(layout.title.lines.length <= 3)
    let height =
      layout.title.lines.length * layout.title.size * 1.1 +
      28 +
      layout.description.lines.length * layout.description.size * 1.45
    assert.ok(height <= 340, `${height}`)
    assert.ok(layout.description.lines.at(-1)!.endsWith('…'))
  })

  it('renders a 1200 by 630 PNG with the text escaped', () => {
    let svg = shareImageSvg({ title: 'Tabs <& "quotes">', description: "A component's description." }, fonts)
    assert.ok(svg.includes('Tabs &#60;&#38; &#34;quotes&#34;&#62;'))
    let png = renderShareImage({ title: 'Tabs', description: 'Panels you switch between with a row of tabs.' })
    let view = new DataView(png.buffer, png.byteOffset)
    assert.equal(new TextDecoder().decode(png.slice(1, 4)), 'PNG')
    assert.deepEqual([view.getUint32(16), view.getUint32(20)], [1200, 630])
  })
})
