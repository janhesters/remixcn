// RemixCN's approved mark (C-3627, R-1313): an italic, extended R with two
// diagonal cuts, on a 256 by 256 grid. The header draws it in one colour, and
// brand.ts draws the same shapes on the dark tile for every icon and share
// image, so no output can keep an older drawing.

export const brandMark = {
  size: 256,
  viewBox: '0 0 256 256',
  /** The letter, drawn under `letterTransform`, with its counter cut out by the even-odd rule. */
  letter:
    'M44 58 H158 C196 58 214 82 214 108 C214 132 200 148 178 154 L216 198 H168 L134 158 H88 V198 H44 Z M88 92 V126 H152 C164 126 170 119 170 109 C170 99 164 92 152 92 Z',
  letterTransform: 'skewX(-14) translate(44 4)',
  /** The two cuts, round strokes that a mask takes out of the letter. */
  cuts: 'M114 44 L93 98 M148 44 L130 92',
  cutWidth: 13,
  /** The tile's corner radius. */
  tileRadius: 56,
} as const

/** The mask that takes the cuts out of whatever it masks, under the id `id`. */
export function brandCutMask(id: string): string {
  let { size, cuts, cutWidth } = brandMark
  return `<mask id="${id}"><rect width="${size}" height="${size}" fill="#fff"/><path d="${cuts}" stroke="#000" stroke-width="${cutWidth}" stroke-linecap="round"/></mask>`
}
