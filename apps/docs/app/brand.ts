// RemixCN's mark and the browser icons drawn from it (R-1226, C-3627): the
// approved R with two cuts, light on the site's dark neutral tile, in every
// browser theme, as Jan chose. Every icon and share image draws this one tile,
// and the header and remixcn-mark.svg the same letter in one colour, from the
// shapes in public/brand-mark.ts. The raster sizes come from the SVG through
// the same renderer, so they can't drift apart.
import { brandCutMask, brandMark } from './public/brand-mark.ts'
import { themeColors } from './public/theme-color.ts'
import { basePath, siteName } from './site.ts'

/** theme.css's neutral colors as sRGB: the backgrounds, the dark scheme's text, its muted text, and a frame line. */
export const brandColors = {
  light: themeColors.light,
  dark: themeColors.dark,
  foreground: '#fafafa',
  muted: '#a1a1a1',
  line: '#404040',
  /** The one-colour mark's fill as a file of its own: Tailwind's neutral-500, at 3:1 or more on white and on the dark tile's neutral. */
  neutral: '#737373',
} as const

/** The tile's color and the letter's on it. */
const tile = { fill: brandColors.dark, letter: brandColors.foreground } as const

const letterPath = (attributes: string) =>
  `<path transform="${brandMark.letterTransform}" fill-rule="evenodd" d="${brandMark.letter}" ${attributes}/>`

/** The letter with its cuts, filled with `fill`, masked by the mask `maskId` names. */
const cutLetter = (fill: string, maskId: string) =>
  `<defs>${brandCutMask(maskId)}</defs><g mask="url(#${maskId})">${letterPath(`fill="${fill}"`)}</g>`

/** The dark tile with the letter, on the 256 grid, as shapes for another SVG; `outline` strokes the tile's edge. */
function tileShapes(maskId: string, outline?: { color: string; width: number }): string {
  let { size, tileRadius } = brandMark
  let stroke = outline ? ` stroke="${outline.color}" stroke-width="${outline.width}"` : ''
  return `<rect width="${size}" height="${size}" rx="${tileRadius}" fill="${tile.fill}"${stroke}/>${cutLetter(tile.letter, maskId)}`
}

/** The mark on its dark tile as an SVG document of its own, `size` pixels wide. */
export function markSvg(size = 32): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${brandMark.viewBox}">${tileShapes('remixcn-cut')}</svg>`
}

/**
 * The tiled mark's shapes for another SVG, such as a share image, placed at
 * `x` and `y` and `size` wide. On a background of the tile's own color, an
 * outline of `outline` color, one pixel wide at that size, shows its edge.
 */
export function markShapes(x: number, y: number, size: number, outline?: string): string {
  let scale = size / brandMark.size
  return `<g transform="translate(${x} ${y}) scale(${scale})">${tileShapes(
    'remixcn-share-cut',
    outline ? { color: outline, width: 1 / scale } : undefined,
  )}</g>`
}

/** The SVG favicon: the tiled mark, the same in both schemes. */
export const faviconSvg = `${markSvg()}\n`

/** The one-colour mark at /remixcn-mark.svg, for listings that embed it as an image, where the site's CSS can't reach. */
export const oneColourMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${brandMark.size}" height="${brandMark.size}" viewBox="${brandMark.viewBox}">${cutLetter(brandColors.neutral, 'remixcn-mark-cut')}</svg>
`

/** A raster icon the site serves from its root: its file and size. */
export interface RasterIcon {
  file: string
  size: number
  /** An ICO file wraps the PNG; every other icon is the PNG itself. */
  format: 'png' | 'ico'
}

/** The icon set of shadcn/ui's site, at the root of the site. */
export const rasterIcons: RasterIcon[] = [
  { file: 'favicon.ico', size: 32, format: 'ico' },
  { file: 'favicon-16x16.png', size: 16, format: 'png' },
  { file: 'favicon-32x32.png', size: 32, format: 'png' },
  { file: 'apple-touch-icon.png', size: 180, format: 'png' },
  { file: 'android-chrome-192x192.png', size: 192, format: 'png' },
  { file: 'android-chrome-512x512.png', size: 512, format: 'png' },
]

export const brandFiles = {
  svgIcon: 'favicon.svg',
  oneColourMark: 'remixcn-mark.svg',
  manifest: 'site.webmanifest',
} as const

/** The URL of a file at the site's root, such as `/favicon.ico`. */
export const rootFileUrl = (file: string) => `${basePath}${file}`

/** The links the head gives a browser: the ICO, the 16-pixel shortcut, the 32-pixel PNG, the SVG, the touch icon and the manifest. */
export const iconLinks = [
  { rel: 'icon', href: rootFileUrl('favicon.ico'), sizes: '32x32' },
  { rel: 'shortcut icon', href: rootFileUrl('favicon-16x16.png'), type: 'image/png', sizes: '16x16' },
  { rel: 'icon', href: rootFileUrl('favicon-32x32.png'), type: 'image/png', sizes: '32x32' },
  { rel: 'icon', href: rootFileUrl(brandFiles.svgIcon), type: 'image/svg+xml' },
  { rel: 'apple-touch-icon', href: rootFileUrl('apple-touch-icon.png'), sizes: '180x180' },
  { rel: 'manifest', href: rootFileUrl(brandFiles.manifest) },
]

/** The web app manifest: the name, the two Android icons with their sizes and types, and the colors. */
export function webManifest(description: string): string {
  let icons = rasterIcons
    .filter((icon) => icon.file.startsWith('android-chrome-'))
    .map((icon) => ({ src: rootFileUrl(icon.file), sizes: `${icon.size}x${icon.size}`, type: 'image/png' }))
  let manifest = {
    name: siteName,
    short_name: siteName,
    description,
    start_url: basePath,
    icons,
    theme_color: brandColors.dark,
    background_color: brandColors.light,
    display: 'standalone',
  }
  return `${JSON.stringify(manifest, null, 2)}\n`
}

/** An ICO file that holds one PNG image, as every browser since 2007 reads it. */
export function icoFromPng(png: Uint8Array, size: number): Uint8Array<ArrayBuffer> {
  if (size < 1 || size > 256) throw new Error(`An ICO image is 1 to 256 pixels wide, not ${size}`)
  let ico = new Uint8Array(22 + png.byteLength)
  let view = new DataView(ico.buffer)
  view.setUint16(2, 1, true)
  view.setUint16(4, 1, true)
  view.setUint8(6, size === 256 ? 0 : size)
  view.setUint8(7, size === 256 ? 0 : size)
  view.setUint16(10, 1, true)
  view.setUint16(12, 32, true)
  view.setUint32(14, png.byteLength, true)
  view.setUint32(18, 22, true)
  ico.set(png, 22)
  return ico
}
