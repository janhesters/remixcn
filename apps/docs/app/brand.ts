// RemixCN's mark and the browser icons drawn from it (R-1226): an R of round
// strokes on a rounded tile, in the site's own neutral colors. The light
// version is a dark tile for light surfaces, the dark version a light tile for
// dark ones, and the SVG favicon switches between them with the device's
// scheme. Every icon and share image draws this one mark, and the raster
// sizes come from it through the same renderer, so they can't drift apart.
import { themeColors } from './public/theme-color.ts'
import { basePath, siteName } from './site.ts'

/** theme.css's neutral colors as sRGB: the backgrounds, the dark scheme's text, its muted text, and a frame line. */
export const brandColors = {
  light: themeColors.light,
  dark: themeColors.dark,
  foreground: '#fafafa',
  muted: '#a1a1a1',
  line: '#404040',
} as const

export type MarkVariant = 'light' | 'dark'

const tiles: Record<MarkVariant, { tile: string; glyph: string }> = {
  light: { tile: brandColors.dark, glyph: brandColors.foreground },
  dark: { tile: brandColors.foreground, glyph: brandColors.dark },
}

/** The R on a 32 by 32 grid: a stem, a bowl and a leg, with round ends that stay open at 16 pixels. */
const glyphPath = 'M10.5 24V8h6.25a4.75 4.75 0 0 1 0 9.5H10.5M16 17.5 21.5 24'
const glyphStroke = 'fill="none" stroke-width="3.25" stroke-linecap="round" stroke-linejoin="round"'

/** The mark's tile shape: rounded for favicons and app icons, square for a touch icon, which the system rounds itself. */
export type TileShape = 'rounded' | 'square'

function tileRect(shape: TileShape, attributes: string) {
  return `<rect width="32" height="32"${shape === 'rounded' ? ' rx="7"' : ''} ${attributes}/>`
}

/** The mark as its own SVG document, `size` pixels wide, in one version. */
export function markSvg(variant: MarkVariant, size = 32, shape: TileShape = 'rounded'): string {
  let { tile, glyph } = tiles[variant]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">${tileRect(
    shape,
    `fill="${tile}"`,
  )}<path d="${glyphPath}" stroke="${glyph}" ${glyphStroke}/></svg>`
}

/** The mark's shapes for another SVG, such as a share image, placed at `x` and `y` and `size` wide. */
export function markShapes(variant: MarkVariant, x: number, y: number, size: number): string {
  let { tile, glyph } = tiles[variant]
  return `<g transform="translate(${x} ${y}) scale(${size / 32})">${tileRect('rounded', `fill="${tile}"`)}<path d="${glyphPath}" stroke="${glyph}" ${glyphStroke}/></g>`
}

/** The SVG favicon: the light version, and the dark one when the device shows a dark scheme. */
export const adaptiveMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><style>.tile{fill:${tiles.light.tile}}.glyph{stroke:${tiles.light.glyph}}@media (prefers-color-scheme: dark){.tile{fill:${tiles.dark.tile}}.glyph{stroke:${tiles.dark.glyph}}}</style>${tileRect(
  'rounded',
  'class="tile"',
)}<path class="glyph" d="${glyphPath}" ${glyphStroke}/></svg>
`

/** A raster icon the site serves from its root: its file, size, and the mark's version and shape it draws. */
export interface RasterIcon {
  file: string
  size: number
  variant: MarkVariant
  shape: TileShape
  /** An ICO file wraps the PNG; every other icon is the PNG itself. */
  format: 'png' | 'ico'
}

/** The icon set of shadcn/ui's site, at the root of the site. */
export const rasterIcons: RasterIcon[] = [
  { file: 'favicon.ico', size: 32, variant: 'light', shape: 'rounded', format: 'ico' },
  { file: 'favicon-16x16.png', size: 16, variant: 'light', shape: 'rounded', format: 'png' },
  { file: 'favicon-32x32.png', size: 32, variant: 'light', shape: 'rounded', format: 'png' },
  { file: 'apple-touch-icon.png', size: 180, variant: 'light', shape: 'square', format: 'png' },
  { file: 'android-chrome-192x192.png', size: 192, variant: 'light', shape: 'rounded', format: 'png' },
  { file: 'android-chrome-512x512.png', size: 512, variant: 'light', shape: 'rounded', format: 'png' },
]

export const brandFiles = {
  svgIcon: 'favicon.svg',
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
