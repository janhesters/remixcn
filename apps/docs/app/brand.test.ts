import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { adaptiveMarkSvg, icoFromPng, iconLinks, markSvg, rasterIcons, webManifest } from './brand.ts'
import { renderIcon } from './images.ts'

function pngSize(bytes: Uint8Array) {
  let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  return [view.getUint32(16), view.getUint32(20)]
}

describe("RemixCN's mark and icons", () => {
  it('draws the mark from shapes alone, in a light and a dark version, and switches with the scheme in the SVG favicon', () => {
    for (let svg of [markSvg('light'), markSvg('dark'), adaptiveMarkSvg]) {
      assert.doesNotMatch(svg, /<text|<image|href=/)
    }
    assert.notEqual(markSvg('light'), markSvg('dark'))
    assert.match(adaptiveMarkSvg, /@media \(prefers-color-scheme: dark\)/)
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
