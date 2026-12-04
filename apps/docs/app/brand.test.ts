import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  brandColors,
  faviconSvg,
  icoFromPng,
  iconLinks,
  markSvg,
  oneColourMarkSvg,
  rasterIcons,
  webManifest,
} from './brand.ts'
import { renderIcon } from './images.ts'
import { brandMark } from './public/brand-mark.ts'

function pngSize(bytes: Uint8Array) {
  let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  return [view.getUint32(16), view.getUint32(20)]
}

describe("RemixCN's mark and icons", () => {
  it("draws the approved dark tile and its letter's two cuts from shapes alone, the same in both schemes", () => {
    for (let svg of [markSvg(), faviconSvg]) {
      assert.doesNotMatch(svg, /<text|<image|href=|prefers-color-scheme/)
      assert.match(svg, new RegExp(`<rect width="256" height="256" rx="${brandMark.tileRadius}" fill="#0a0a0a"/>`))
      assert.ok(svg.includes(`<path d="${brandMark.cuts}" stroke="#000" stroke-width="13" stroke-linecap="round"/>`))
      assert.ok(svg.includes(`fill-rule="evenodd" d="${brandMark.letter}" fill="#fafafa"`))
    }
  })

  it('serves the one-colour mark without a tile, in a neutral that reads on white and on the dark tile', () => {
    assert.doesNotMatch(oneColourMarkSvg, /<rect[^>]*rx=|var\(|<style/)
    assert.ok(oneColourMarkSvg.includes(`d="${brandMark.letter}" fill="${brandColors.neutral}"`))
    assert.ok(oneColourMarkSvg.includes(brandMark.cuts))
  })

  it('renders each raster icon at its size, and wraps the 32-pixel PNG in the ICO', () => {
    for (let icon of rasterIcons) {
      let bytes = renderIcon(icon)
      if (icon.format === 'png') {
        assert.deepEqual(pngSize(bytes), [icon.size, icon.size], icon.file)
        continue
      }
      let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
      assert.deepEqual([view.getUint16(0, true), view.getUint16(2, true), view.getUint16(4, true)], [0, 1, 1])
      assert.deepEqual([view.getUint8(6), view.getUint8(7)], [32, 32])
      assert.equal(view.getUint32(14, true), bytes.byteLength - 22)
      assert.deepEqual(pngSize(bytes.slice(22)), [32, 32])
    }
    assert.throws(() => icoFromPng(new Uint8Array(8), 300), /1 to 256 pixels/)
  })

  it('names RemixCN and its two Android icons in the manifest, and links every icon from the head', () => {
    let manifest = JSON.parse(webManifest('A description.'))
    assert.equal(manifest.name, 'RemixCN')
    assert.deepEqual(manifest.icons, [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ])
    assert.deepEqual(
      iconLinks.map((link) => [link.rel, link.href]),
      [
        ['icon', '/favicon.ico'],
        ['shortcut icon', '/favicon-16x16.png'],
        ['icon', '/favicon-32x32.png'],
        ['icon', '/favicon.svg'],
        ['apple-touch-icon', '/apple-touch-icon.png'],
        ['manifest', '/site.webmanifest'],
      ],
    )
  })
})
