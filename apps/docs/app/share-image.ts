// The share image of a page, the picture a link preview shows (R-1226): a
// 1200 by 630 SVG after shadcn/ui's preview layout (MIT, Copyright (c) 2023
// shadcn; SOURCES.md names the file): the dark background inside a frame of
// lines, the page's title large, its description quieter below, and the
// RemixCN mark with its name in the lower right. SVG text never wraps, so the
// lines are broken here with the font's own widths, and text that would leave
// the frame ends in an ellipsis. The metadata keeps the full text.
import { brandColors, markShapes } from './brand.ts'
import type { FontMetrics } from './font-metrics.ts'
import { siteName } from './site.ts'

/** The width and height of every share image, which the social tags declare and the renderer draws. */
export const shareImageSize = { width: 1200, height: 630 } as const

/** The family the share images set their text in, which the renderer loads from apps/docs/fonts/. */
export const shareImageFont = 'Geist'

export interface ShareImageFonts {
  regular: FontMetrics
  semibold: FontMetrics
}

export interface ShareImageText {
  title: string
  description: string
}

/** The box the title and description stay in: the frame's inner area, above the mark. */
const box = { x: 128, y: 120, width: 896, height: 340 } as const
const titleSpacing = -0.025
const kerningMargin = 0.97
const ellipsis = '…'

interface TextStyle {
  metrics: FontMetrics
  size: number
  letterSpacing: number
}

const width = (text: string, style: TextStyle) => style.metrics.measure(text, style.size, style.letterSpacing)

/** Ends `text` with an ellipsis, dropping words until it fits `room`. */
function shorten(text: string, style: TextStyle, room: number): string {
  let words = text.split(' ')
  while (words.length > 1 && width(`${words.join(' ')}${ellipsis}`, style) > room) words.pop()
  let line = words.join(' ').replace(/[\s,.;:–—-]+$/, '')
  while (line.length > 1 && width(`${line}${ellipsis}`, style) > room) line = line.slice(0, -1)
  return `${line}${ellipsis}`
}

/**
 * Breaks `text` into lines no wider than `room`, at spaces, and at most
 * `maxLines` of them: the last one ends in an ellipsis when text is left over.
 * A word wider than the whole line breaks where it must.
 */
export function wrapText(text: string, style: TextStyle, room: number, maxLines: number): string[] {
  let fits = (line: string) => width(line, style) <= room * kerningMargin
  let lines: string[] = []
  let words = text.trim().split(/\s+/).filter(Boolean)
  let current = ''
  for (let index = 0; index < words.length; index++) {
    let word = words[index]!
    let candidate = current === '' ? word : `${current} ${word}`
    if (fits(candidate)) {
      current = candidate
      continue
    }
    if (current !== '') {
      lines.push(current)
      current = ''
      index--
      continue
    }
    let cut = word.length
    while (cut > 1 && !fits(word.slice(0, cut))) cut--
    lines.push(word.slice(0, cut))
    words[index] = word.slice(cut)
    index--
  }
  if (current !== '') lines.push(current)
  if (lines.length <= maxLines) return lines
  let kept = lines.slice(0, maxLines)
  kept[maxLines - 1] = shorten(`${kept[maxLines - 1]} ${lines[maxLines]}`, style, room * kerningMargin)
  return kept
}

/**
 * Wraps `text` as wrapText does, then narrows the lines until one more pixel
 * would add a line, as CSS's text-wrap: balance does, so a title doesn't end
 * on a lone word.
 */
export function balanceText(text: string, style: TextStyle, room: number, maxLines: number): string[] {
  let lines = wrapText(text, style, room, maxLines)
  if (lines.length < 2 || lines.at(-1)!.endsWith(ellipsis)) return lines
  let keeps = (candidate: number) => {
    let wrapped = wrapText(text, style, candidate, maxLines)
    return wrapped.length === lines.length && !wrapped.at(-1)!.endsWith(ellipsis)
  }
  let low = room / lines.length
  let high = room
  for (let step = 0; step < 12; step++) {
    let middle = (low + high) / 2
    if (keeps(middle)) high = middle
    else low = middle
  }
  return wrapText(text, style, high, maxLines)
}

function escapeXml(text: string): string {
  return text.replace(/[<>&'"]/g, (character) => `&#${character.charCodeAt(0)};`)
}

export interface ShareImageLayout {
  title: { size: number; lines: string[] }
  description: { size: number; lines: string[] }
}

/** Fits the title, large and at most three lines, then as many lines of the description as the box has room for. */
export function layoutShareImage(text: ShareImageText, fonts: ShareImageFonts): ShareImageLayout {
  let titleStyle = (size: number): TextStyle => ({ metrics: fonts.semibold, size, letterSpacing: titleSpacing })
  let titleSize = text.title.length > 24 ? 64 : 80
  let titleLines = balanceText(text.title, titleStyle(titleSize), box.width, 2)
  if (titleLines.at(-1)?.endsWith(ellipsis)) {
    titleSize = 52
    titleLines = balanceText(text.title, titleStyle(titleSize), box.width, 3)
  }
  let descriptionSize = 32
  let room = box.height - titleLines.length * titleSize * 1.1 - 28
  let descriptionLines = wrapText(
    text.description,
    { metrics: fonts.regular, size: descriptionSize, letterSpacing: 0 },
    box.width,
    Math.max(1, Math.min(4, Math.floor(room / (descriptionSize * 1.45)))),
  )
  return {
    title: { size: titleSize, lines: titleLines },
    description: { size: descriptionSize, lines: descriptionLines },
  }
}

/** The share image as SVG, with its text set in the share image font. */
export function shareImageSvg(text: ShareImageText, fonts: ShareImageFonts): string {
  let { width: imageWidth, height: imageHeight } = shareImageSize
  let layout = layoutShareImage(text, fonts)
  let titleLine = layout.title.size * 1.1
  let descriptionLine = layout.description.size * 1.45
  let gap = 28
  let height = layout.title.lines.length * titleLine + gap + layout.description.lines.length * descriptionLine
  let top = box.y + (box.height - height) / 2
  let baseline = (lineTop: number, lineHeight: number, size: number) => lineTop + (lineHeight - size) / 2 + size * 0.8

  let titleText = layout.title.lines.map(
    (line, index) =>
      `<text x="${box.x}" y="${baseline(top + index * titleLine, titleLine, layout.title.size).toFixed(1)}" font-size="${layout.title.size}" font-weight="600" letter-spacing="${(titleSpacing * layout.title.size).toFixed(2)}" fill="${brandColors.foreground}">${escapeXml(line)}</text>`,
  )
  let descriptionTop = top + layout.title.lines.length * titleLine + gap
  let descriptionText = layout.description.lines.map(
    (line, index) =>
      `<text x="${box.x}" y="${baseline(descriptionTop + index * descriptionLine, descriptionLine, layout.description.size).toFixed(1)}" font-size="${layout.description.size}" font-weight="400" fill="${brandColors.muted}">${escapeXml(line)}</text>`,
  )
  let frame = [
    `<line x1="64" y1="0" x2="64" y2="${imageHeight}" stroke-dasharray="6 6"/>`,
    `<line x1="${imageWidth - 64}" y1="0" x2="${imageWidth - 64}" y2="${imageHeight}" stroke-dasharray="6 6"/>`,
    `<line x1="0" y1="64" x2="${imageWidth}" y2="64"/>`,
    `<line x1="0" y1="${imageHeight - 64}" x2="${imageWidth}" y2="${imageHeight - 64}"/>`,
  ]
  let markSize = 48
  let markX = imageWidth - 96 - markSize
  let markY = imageHeight - 96 - markSize

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${imageWidth}" height="${imageHeight}" viewBox="0 0 ${imageWidth} ${imageHeight}" font-family="${shareImageFont}">
<rect width="${imageWidth}" height="${imageHeight}" fill="${brandColors.dark}"/>
<g stroke="${brandColors.line}" stroke-width="1">${frame.join('')}</g>
${titleText.join('\n')}
${descriptionText.join('\n')}
${markShapes(markX, markY, markSize, brandColors.line)}
<text x="${markX - 16}" y="${markY + markSize / 2 + 11}" font-size="30" font-weight="600" letter-spacing="-0.6" text-anchor="end" fill="${brandColors.foreground}">${siteName}</text>
</svg>
`
}
