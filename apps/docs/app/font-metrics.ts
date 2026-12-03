// Measures text in a TrueType font from its own tables, so the share images
// can wrap a page's title and description inside their frame: an SVG
// renderer draws text where it's told and never wraps it. It reads the units
// per em (head), the advance widths (hhea and hmtx) and the character map
// (cmap formats 4 and 12). Kerning is left out, so a caller keeps a margin.

export interface FontMetrics {
  /** The width of `text` at `size` pixels, with `letterSpacing` in em after each character. */
  measure(text: string, size: number, letterSpacing?: number): number
}

function tables(view: DataView) {
  let found = new Map<string, number>()
  let count = view.getUint16(4)
  for (let index = 0; index < count; index++) {
    let record = 12 + index * 16
    let tag = String.fromCharCode(...[0, 1, 2, 3].map((byte) => view.getUint8(record + byte)))
    found.set(tag, view.getUint32(record + 8))
  }
  let table = (tag: string) => {
    let offset = found.get(tag)
    if (offset === undefined) throw new Error(`The font has no ${tag} table`)
    return offset
  }
  return table
}

type GlyphLookup = (codePoint: number) => number

function format4(view: DataView, offset: number): GlyphLookup {
  let segments = view.getUint16(offset + 6) / 2
  let ends = offset + 14
  let starts = ends + segments * 2 + 2
  let deltas = starts + segments * 2
  let rangeOffsets = deltas + segments * 2
  return (codePoint) => {
    if (codePoint > 0xffff) return 0
    for (let segment = 0; segment < segments; segment++) {
      if (view.getUint16(ends + segment * 2) < codePoint) continue
      let start = view.getUint16(starts + segment * 2)
      if (start > codePoint) return 0
      let delta = view.getInt16(deltas + segment * 2)
      let rangeOffset = view.getUint16(rangeOffsets + segment * 2)
      if (rangeOffset === 0) return (codePoint + delta) & 0xffff
      let glyph = view.getUint16(rangeOffsets + segment * 2 + rangeOffset + (codePoint - start) * 2)
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff
    }
    return 0
  }
}

function format12(view: DataView, offset: number): GlyphLookup {
  let groups = view.getUint32(offset + 12)
  return (codePoint) => {
    for (let group = 0; group < groups; group++) {
      let record = offset + 16 + group * 12
      let start = view.getUint32(record)
      let end = view.getUint32(record + 4)
      if (codePoint >= start && codePoint <= end) return view.getUint32(record + 8) + codePoint - start
    }
    return 0
  }
}

function characterMap(view: DataView, cmap: number): GlyphLookup {
  let count = view.getUint16(cmap + 2)
  let subtables = Array.from({ length: count }, (_, index) => {
    let record = cmap + 4 + index * 8
    let offset = cmap + view.getUint32(record + 4)
    return {
      platform: view.getUint16(record),
      encoding: view.getUint16(record + 2),
      format: view.getUint16(offset),
      offset,
    }
  })
  let full = subtables.find((table) => table.format === 12 && (table.platform === 0 || table.platform === 3))
  if (full) return format12(view, full.offset)
  let basic = subtables.find((table) => table.format === 4 && (table.platform === 0 || table.platform === 3))
  if (basic) return format4(view, basic.offset)
  throw new Error('The font has no Unicode character map')
}

/** Reads the metrics of a TrueType or OpenType font file. */
export function readFontMetrics(bytes: Uint8Array): FontMetrics {
  let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  let table = tables(view)
  let unitsPerEm = view.getUint16(table('head') + 18)
  let metricCount = view.getUint16(table('hhea') + 34)
  let hmtx = table('hmtx')
  let glyphOf = characterMap(view, table('cmap'))
  let advance = (glyph: number) => view.getUint16(hmtx + Math.min(glyph, metricCount - 1) * 4)
  let widths = new Map<number, number>()
  let widthOf = (codePoint: number) => {
    let width = widths.get(codePoint)
    if (width === undefined) {
      width = advance(glyphOf(codePoint)) / unitsPerEm
      widths.set(codePoint, width)
    }
    return width
  }

  return {
    measure(text, size, letterSpacing = 0) {
      let em = 0
      let characters = 0
      for (let character of text) {
        em += widthOf(character.codePointAt(0)!)
        characters++
      }
      return (em + letterSpacing * characters) * size
    },
  }
}
