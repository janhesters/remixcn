// Reads the copyright record a WOFF2 font carries in its name table (ID 0),
// so a preset font's credit comes from the shipped file itself, never from
// a package's metadata about it (#381).
import { brotliDecompressSync } from 'node:zlib'

// The table tags a WOFF2 directory names by index: https://www.w3.org/TR/WOFF2/#table_dir_format
const knownTags = (
  'cmap,head,hhea,hmtx,maxp,name,OS/2,post,cvt ,fpgm,glyf,loca,prep,CFF ,VORG,EBDT,EBLC,gasp,hdmx,kern,LTSH,PCLT,VDMX,vhea,vmtx,BASE,GDEF,GPOS,GSUB,EBSC,JSTF,' +
  'MATH,CBDT,CBLC,COLR,CPAL,SVG ,sbix,acnt,avar,bdat,bloc,bsln,cvar,fdsc,feat,fmtx,fvar,gvar,hsty,just,lcar,mort,morx,opbd,prop,trak,Zapf,Silf,Glat,Gloc,Feat,Sill'
).split(',')

const windows = 3
const macintosh = 1

/** The tables of a WOFF2 file, decompressed, by tag. */
function woff2Tables(font: Uint8Array): Map<string, Buffer> {
  let bytes = Buffer.from(font.buffer, font.byteOffset, font.byteLength)
  if (bytes.toString('latin1', 0, 4) !== 'wOF2') throw new Error('not a WOFF2 file')
  let count = bytes.readUInt16BE(12)
  let compressedLength = bytes.readUInt32BE(20)
  let at = 48
  let base128 = () => {
    let value = 0
    for (let index = 0; index < 5; index++) {
      let byte = bytes[at++]!
      value = value * 128 + (byte & 0x7f)
      if ((byte & 0x80) === 0) return value
    }
    throw new Error('a WOFF2 length runs past five bytes')
  }
  let directory: Array<{ tag: string; length: number }> = []
  for (let index = 0; index < count; index++) {
    let flags = bytes[at++]!
    let tag = (flags & 0x3f) === 0x3f ? bytes.toString('latin1', at, (at += 4)) : knownTags[flags & 0x3f]!
    let transform = flags >> 6
    let length = base128()
    let transformed = tag === 'glyf' || tag === 'loca' ? transform === 0 : transform !== 0
    if (transformed) length = base128()
    directory.push({ tag, length })
  }
  let data = brotliDecompressSync(bytes.subarray(at, at + compressedLength))
  let tables = new Map<string, Buffer>()
  let offset = 0
  for (let { tag, length } of directory) {
    tables.set(tag, data.subarray(offset, offset + length))
    offset += length
  }
  return tables
}

/** The font's copyright notice, from its name table: the Windows record, or the Macintosh one. */
export function woff2Copyright(font: Uint8Array): string {
  let name = woff2Tables(font).get('name')
  if (!name) throw new Error('the font has no name table')
  let count = name.readUInt16BE(2)
  let strings = name.readUInt16BE(4)
  let records = Array.from({ length: count }, (_, index) => {
    let [platform, , , id, length, offset] = [0, 2, 4, 6, 8, 10].map((field) =>
      name.readUInt16BE(6 + index * 12 + field),
    )
    let raw = name.subarray(strings + offset!, strings + offset! + length!)
    let text = platform === windows ? Buffer.from(raw).swap16().toString('utf16le') : raw.toString('latin1')
    return { platform, id, text }
  })
  let copyright = records.filter((record) => record.id === 0)
  let notice = (
    copyright.find((record) => record.platform === windows) ?? copyright.find((record) => record.platform === macintosh)
  )?.text
  if (!notice) throw new Error('the font names no copyright')
  return notice
}
