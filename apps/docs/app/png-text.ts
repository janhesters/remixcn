// Text a PNG carries about itself, in iTXt chunks of UTF-8 text by keyword,
// such as the Title and Description keywords the PNG specification lists.
// The share images record the title and description they were drawn from,
// so a test of the built site can compare each image with its page's head.

const signatureLength = 8
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let bit = 0; bit < 8; bit++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (let byte of bytes) crc = crcTable[(crc ^ byte) & 0xff]! ^ (crc >>> 8)
  return (crc ^ 0xffffffff) >>> 0
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  let bytes = new Uint8Array(12 + data.byteLength)
  let view = new DataView(bytes.buffer)
  view.setUint32(0, data.byteLength)
  bytes.set(new TextEncoder().encode(type), 4)
  bytes.set(data, 8)
  view.setUint32(8 + data.byteLength, crc32(bytes.subarray(4, 8 + data.byteLength)))
  return bytes
}

/** An uncompressed iTXt chunk: the keyword, no language tag or translated keyword, and the text. */
function textChunk(keyword: string, text: string): Uint8Array {
  if (!/^[\x20-\x7e]{1,79}$/.test(keyword)) throw new Error(`"${keyword}" is no PNG text keyword`)
  let encoder = new TextEncoder()
  let head = encoder.encode(keyword)
  let body = encoder.encode(text)
  let data = new Uint8Array(head.byteLength + 5 + body.byteLength)
  data.set(head, 0)
  data.set(body, head.byteLength + 5)
  return chunk('iTXt', data)
}

/** The chunks of a PNG after its signature, each with its type, data and where it starts. */
function* chunks(png: Uint8Array) {
  let view = new DataView(png.buffer, png.byteOffset, png.byteLength)
  let offset = signatureLength
  while (offset + 12 <= png.byteLength) {
    let length = view.getUint32(offset)
    let type = new TextDecoder().decode(png.subarray(offset + 4, offset + 8))
    yield { type, offset, data: png.subarray(offset + 8, offset + 8 + length) }
    offset += 12 + length
  }
}

/** The PNG with a text chunk for each entry, before its image data. */
export function withPngText(png: Uint8Array, entries: Record<string, string>): Uint8Array<ArrayBuffer> {
  let imageData = [...chunks(png)].find((each) => each.type === 'IDAT')
  if (!imageData) throw new Error('The PNG has no image data')
  let text = Object.entries(entries).map(([keyword, value]) => textChunk(keyword, value))
  let length = png.byteLength + text.reduce((sum, each) => sum + each.byteLength, 0)
  let result = new Uint8Array(length)
  result.set(png.subarray(0, imageData.offset), 0)
  let offset = imageData.offset
  for (let each of text) {
    result.set(each, offset)
    offset += each.byteLength
  }
  result.set(png.subarray(imageData.offset), offset)
  return result
}

/** The uncompressed iTXt entries of a PNG, by keyword. */
export function readPngText(png: Uint8Array): Record<string, string> {
  let entries: Record<string, string> = {}
  for (let { type, data } of chunks(png)) {
    if (type !== 'iTXt') continue
    let keywordEnd = data.indexOf(0)
    if (keywordEnd < 0 || data[keywordEnd + 1] !== 0) continue
    let languageEnd = data.indexOf(0, keywordEnd + 3)
    let translatedEnd = data.indexOf(0, languageEnd + 1)
    if (languageEnd < 0 || translatedEnd < 0) continue
    let decoder = new TextDecoder()
    entries[decoder.decode(data.subarray(0, keywordEnd))] = decoder.decode(data.subarray(translatedEnd + 1))
  }
  return entries
}
