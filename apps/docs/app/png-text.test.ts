import { crc32 } from 'node:zlib'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { markSvg } from './brand.ts'
import { renderPng, renderShareImage } from './images.ts'
import { readPngText, withPngText } from './png-text.ts'

/** Each chunk's type, and whether its checksum matches what zlib computes for it. */
function chunkList(png: Uint8Array) {
  let view = new DataView(png.buffer, png.byteOffset, png.byteLength)
  let list: { type: string; valid: boolean }[] = []
  for (let offset = 8; offset < png.byteLength;) {
    let length = view.getUint32(offset)
    let type = new TextDecoder().decode(png.subarray(offset + 4, offset + 8))
    let valid = view.getUint32(offset + 8 + length) === crc32(png.subarray(offset + 4, offset + 8 + length))
    list.push({ type, valid })
    offset += 12 + length
  }
  return list
}

describe('the text a PNG carries', () => {
  it('records UTF-8 text by keyword before the image data, in chunks a PNG reader accepts', () => {
    let png = renderPng(markSvg('light'), 32)
    let text = { Title: 'Chain of Thought - AI Elements for Remix V3 - RemixCN', Description: 'Right-to-left: مرحبا…' }
    let tagged = withPngText(png, text)
    assert.deepEqual(readPngText(tagged), text)
    assert.deepEqual(readPngText(png), {})
    let list = chunkList(tagged)
    assert.ok(
      list.every((chunk) => chunk.valid),
      JSON.stringify(list),
    )
    let types = list.map((chunk) => chunk.type)
    assert.equal(types[0], 'IHDR')
    assert.equal(types.at(-1), 'IEND')
    assert.ok(types.lastIndexOf('iTXt') < types.indexOf('IDAT'), types.join(' '))
    assert.throws(() => withPngText(png, { '': 'x' }), /no PNG text keyword/)
  })

  it('names in each share image the title and description it was drawn from', () => {
    let text = { title: 'Tabs component for Remix V3 - RemixCN', description: 'Panels you switch between with tabs.' }
    assert.deepEqual(readPngText(renderShareImage(text)), { Title: text.title, Description: text.description })
  })
})
