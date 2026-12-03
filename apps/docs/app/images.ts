// Renders the site's images from SVG with resvg, a renderer without a
// browser: the raster icons from the mark, and each page's share image from
// its metadata. It reads only the Geist fonts in apps/docs/fonts/ (SIL Open
// Font License 1.1, fonts/OFL.txt), never the system's fonts or the network,
// so a Pages build and a laptop draw the same pixels.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { Resvg } from '@resvg/resvg-js'

import { icoFromPng, markSvg } from './brand.ts'
import type { RasterIcon } from './brand.ts'
import { readFontMetrics } from './font-metrics.ts'
import { withPngText } from './png-text.ts'
import { layoutShareImage, shareImageFont, shareImageSvg } from './share-image.ts'
import type { ShareImageFonts, ShareImageLayout, ShareImageText } from './share-image.ts'

const fontFiles = ['Geist-Regular.ttf', 'Geist-SemiBold.ttf'].map((file) =>
  fileURLToPath(new URL(`../fonts/${file}`, import.meta.url)),
)

let fonts: ShareImageFonts | undefined

function loadFonts(): ShareImageFonts {
  fonts ??= {
    regular: readFontMetrics(readFileSync(fontFiles[0]!)),
    semibold: readFontMetrics(readFileSync(fontFiles[1]!)),
  }
  return fonts
}

/** Renders an SVG document to PNG bytes at `width` pixels. */
export function renderPng(svg: string, width?: number): Uint8Array<ArrayBuffer> {
  let resvg = new Resvg(svg, {
    ...(width === undefined ? {} : { fitTo: { mode: 'width' as const, value: width } }),
    font: { fontFiles, loadSystemFonts: false, defaultFontFamily: shareImageFont },
  })
  return new Uint8Array(resvg.render().asPng())
}

/** A raster icon's file: the mark at its size, as a PNG or inside an ICO. */
export function renderIcon(icon: RasterIcon): Uint8Array<ArrayBuffer> {
  let png = renderPng(markSvg(icon.variant, icon.size, icon.shape), icon.size)
  return icon.format === 'ico' ? icoFromPng(png, icon.size) : png
}

/** A page's 1200 by 630 share image as a PNG, which records the title and description it was drawn from. */
export function renderShareImage(text: ShareImageText): Uint8Array<ArrayBuffer> {
  let png = renderPng(shareImageSvg(text, loadFonts()))
  return withPngText(png, { Title: text.title, Description: text.description })
}

/** The lines and sizes the share image sets its text in, as the renderer's fonts break them. */
export function shareImageLayout(text: ShareImageText): ShareImageLayout {
  return layoutShareImage(text, loadFonts())
}
